"""Build both views of each card from the same game-data snapshot as the item list."""
from collections import defaultdict
from decimal import Decimal
import re

# Keep the highlights familiar for the original test build. These are field
# names, never observed or manually entered numeric values.
FEATURED = {
    'Greater Expansion':'TechRangeMultiplier TechResist',
    'Superior Duration':'BonusAbilityDurationPercent BulletResist',
    "Hunter's Aura":'Radius BulletArmorReduction FireRateSlow',
    'Juggernaut':'FireRateSlow FireRateSlowDuration SlowResistancePercent',
    'Crushing Fists':'BonusMeleeDamagePercent MaxStacks StunDuration',
    'Transcendent Cooldown':'CooldownReduction ItemCooldownReduction OutOfCombatHealthRegen',
    'Berserker':'DamageToStack WeaponPowerPerStack MaxStacks',
    'Spirit Snatch':'SpiritDamage TechArmorGain TechPowerGain',
    'Lifestrike':'LifestealHeal LifestealHealPercent SlowPercent',
    'Colossus':'BuffBulletResist BuffTechResist BonusMeleeDamagePercent',
    'Scourge':'TechResist StatusResistancePercent AuraRadius',
    'Escalating Exposure':'MagicIncreasePerStack MaxStacks AbilityDuration',
    'Stamina Mastery':'Stamina StaminaCooldownReduction AirMoveIncreasePercent',
    'Magic Carpet':'FlyMoveSpeed AbilityDuration BonusAbilityDurationPercent',
    'Bullet Resilience':'BulletResist BulletResistBelowThreshold HealthThreshold',
    'Spirit Resilience':'TechResist TechResistBelowThreshold HealthThreshold',
}
SHORT = {
    'Spirit amp per stack':'Amp per stack', 'Bonus fly speed':'Flight speed',
    'Bonus ability charges':'Ability charges','Temporary ammo':'Temp. ammo',
    'Out of combat regen':'Out-of-fight regen', 'Bonus spirit power for charged abilities':'Charged spell power',
    'Imbued ability spirit power':'Imbued power','Cooldown reduction for charged abilities':'Charged ability CDR',
    'Faster time between charges':'Faster charges','Ability cooldown reduction':'Ability CDR',
    'Item cooldown reduction':'Item CDR','Ultimate cooldown reduction':'Ultimate CDR',
    'Bullet damage returned':'Bullet return','Spirit damage returned':'Spirit return',
    'Bullet resist vs. NPCs':'NPC bullet resist','Weapon damage vs. NPCs':'Damage vs. NPCs',
    'Air jump/dash distance':'Air jump / dash','Healing from NPCs / orbs':'NPC / orb heal',
    'Headshot bonus damage':'Headshot bonus','Healing from heroes':'Hero hit heal',
    'Heavy melee distance':'Heavy reach','Heal on melee hit':'Melee heal',
    'Melee hit heal':'Hit damage healed','Spirit resist steal':'Resist steal',
    'Spirit power steal':'Power steal','Damage taken to stack':'Damage taken',
    'Delay before effect':'Delay', 'Time for max damage':'Time to max',
    'Weapon damage per stack':'Damage per stack','Current health bonus damage':'Current HP bonus',
    'Active movespeed penalty':'Speed penalty','On-hit prevention percent':'On-hit prevention',
    'Deflection percent':'Deflection','Secondary fire weapon damage':'Alt-fire damage',
    'Max health per second':'Max HP / sec','Spirit resist on spirit damage':'On spirit hit',
    'Restore delay':'Regen delay','Damage parried as heal':'Parried to HP',
    'Healing on ability cast':'Heal per cast', 'Cooldown reduction per hit':'Cooldown per hit',
    'Death immunity duration':'Death immunity', 'Bonus heavy damage':'Heavy hit bonus',
    'Soul value per minute':'Souls per minute','Regeneration duration':'Regen duration',
    'Ambush spirit power':'Ambush power','Imbued ability cooldown':'Imbued cooldown',
    'Bonus weapon damage':'Bonus damage','Health threshold':'Health threshold',
    'Weapon fall-off range':'Falloff range','Footstep sound distance':'Footstep range',
    'Spirit damage reduction':'Spirit reduction','Ambush weapon damage':'Ambush damage',
}
# Section data determines which modifiers the actual shop exposes. Avoid
# unpublished / unused properties such as disabled triggers or test values.
def props(x):
    seen=set()
    for section in x['tooltip_sections']:
        section_type=section.get('section_type') or 'passive'
        assert section_type in ('active','passive','innate')
        for attr in section['section_attributes']:
            for typ in ['elevated_properties','important_properties','properties']:
                for key in attr.get(typ,[]) or []:
                    if key in seen: continue
                    seen.add(key)
                    yield section_type,key,x['properties'].get(key,{}),typ!='properties'

def fmt(n):
    return format(n.normalize(),'f')

def parse(k,p):
    raw=str(p.get('value') or '').strip()
    if not raw:return None
    m=re.fullmatch(r'([+-]?\d+(?:\.\d+)?)(m|s)?',raw)
    assert m,(k,raw)
    v=Decimal(m[1])
    if not v:return None
    label=(p.get('label') or '').strip()
    if k=='HealthThreshold':label='Health threshold'
    assert label,(k,p)
    label=label.capitalize().replace('npcs','NPCs').replace('dps','DPS').replace(' hp',' HP')
    unit=(p.get('postfix') or m[2] or '').strip()
    if k=='HealthThreshold':unit='%'
    if unit=='m' and 'speed' in label.lower():unit='m/s'
    # The API stores some slows as positive magnitudes with a '-' prefix,
    # and other effects as signed numbers with a generic sign token.
    pre=p.get('prefix') or ''
    if v < 0 or pre=='-':sign='-'
    elif pre in ('{s:sign}','+') or k in ('BuffBulletResist','BuffTechResist','ActiveBonusFireRate','ActiveBonusLifesteal','ModelScaleGrowthTooltip'):sign='+'
    else:sign=''
    if unit and unit[0] not in ('%','/'):unit=' '+unit
    if k=='TechArmorDamageReduction' and label.endswith('on spirit damage'):label='Target spirit resist on spirit hit'
    if k in ('BulletResistBelowThreshold','TechResistBelowThreshold'):label='Extra '+label.lower()
    if label=='Spirit power' and unit=='%':label='Spirit power multiplier'
    if label=='Head shot bonus damage':label='Headshot bonus damage'
    if label=='Melee hit heal':label='Melee damage healed'
    return sign+fmt(abs(v))+unit,label

def tooltip_stats(x):
    name=x['name']
    rows={}
    bysection=defaultdict(list)
    cd=Decimal(str(x['properties'].get('AbilityCooldown',{}).get('value') or 0))
    cdkey='AbilityCooldown'
    if name=='Escalating Exposure':
        cdkey='ProcCooldown'
        cd=Decimal(str(x['properties'][cdkey]['value']))
    for group,k,p,important in props(x):
        pair=parse(k,p)
        if pair is None:continue
        value,label=pair
        if k==cdkey and cd>0 and name!='Refresher':continue  # persistent clock
        if value.startswith('-') and group!='innate' and name not in ('Metal Skin','Cheat Death'):
            target={'Bullet resist':'Enemy bullet resist','Spirit resist':'Enemy spirit resist',
                    'Fire rate':'Enemy fire rate','Incoming healing':'Enemy healing received',
                    'Spirit power':'Enemy spirit power','Move speed':'Enemy move speed',
                    'Dash distance':'Enemy dash distance','Max move speed':'Enemy max speed',
                    'Spirit resist on headshot':'Enemy spirit resist on headshot',
                    'Spirit damage reduction':'Enemy spirit damage'}
            label=target.get(label,label)
        if name=='Cheat Death' and k=='DeathImmunityDamageReduction':label='Your damage dealt'
        if name=='Inhibitor' and k=='OutgoingDamagePenaltyPercent':label='Enemy damage dealt'
        if name=='Trophy Collector' and k.startswith('Stacking'):label+=' per stack'
        if name=='Opening Rounds' and k=='BaseAttackDamagePercentBonus':label='Bonus weapon damage'
        if label=='Extra bullet resist' or label=='Extra spirit resist':label+=' at low health'
        short=SHORT.get(label,label)
        if label=='Enemy move speed':short='Enemy speed'
        if label=='Enemy spirit resist on headshot':short='Headshot shred'
        if label=='Enemy healing received':short='Enemy healing'
        if k=='FireRateSlowDuration':short='Slow duration'
        if k=='LifestealHealPercent':short='Hit damage healed'
        if k=='HealthThreshold':short='HP threshold'
        if label=='Spirit power multiplier':short='Spirit multiplier'
        if label.endswith(' at low health'):short=label.removesuffix(' at low health')
        # Use primary game attributes first, then fill with core bonuses.
        weight = (80 if important else 0)+(5 if group!='innate' else 0)
        if label in ('Bullet resist','Weapon damage','Spirit resist','Spirit power','Melee damage','Fire rate','Damage','Spirit damage','Bonus health'):weight+=22
        if label in ('Duration','Max stacks','Damage per second','Bonus damage','Bullet lifesteal','Ability range'):weight+=10
        if label in ('Buildup per shot','Out of combat regen','Gravity scale','Model scale'):weight-=18
        rows[k]=(value,short,weight,label)
        bysection[group].append([value,label])
    order=sorted(rows,key=lambda k:-rows[k][2])
    chosen=FEATURED.get(name,'').split()
    used={rows[k][1] for k in chosen}
    for key in order:
        if len(chosen)>=3:break
        short=rows[key][1]
        if short not in used:
            chosen.append(key)
            used.add(short)
    assert chosen and len(chosen)<=3,name
    summary=[rows[key][:2] for key in chosen]
    assert all(value and label for value,label in summary)
    return {'stats':summary,'groups':dict(bysection),'cooldown':float(cd) if cd>0 and name!='Refresher' else 0}
