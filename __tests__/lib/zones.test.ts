import { getZoneConfig, yearToZone, ZONES, interpolateZoneColors } from '@/lib/zones'

describe('getZoneConfig', () => {
  it('returns surface config for year 1', () => {
    const config = getZoneConfig(1)
    expect(config.zone).toBe('surface')
    expect(config.label).toBe('Ocean Surface')
    expect(config.colors.bg).toBe('#E8F4FD')
    expect(config.colors.accent).toBe('#FFD700')
  })

  it('returns twilight config for year 2', () => {
    const config = getZoneConfig(2)
    expect(config.zone).toBe('twilight')
    expect(config.colors.bg).toBe('#0D3B5E')
  })

  it('returns midnight config for year 3', () => {
    const config = getZoneConfig(3)
    expect(config.zone).toBe('midnight')
    expect(config.colors.bg).toBe('#050810')
    expect(config.colors.accent).toBe('#00D4FF')
  })

  it('returns abyss config for year 4', () => {
    const config = getZoneConfig(4)
    expect(config.zone).toBe('abyss')
    expect(config.colors.bg).toBe('#02020A')
    expect(config.colors.accent).toBe('#FFD700')
  })
})

describe('yearToZone', () => {
  it('maps years to correct zone strings', () => {
    expect(yearToZone(1)).toBe('surface')
    expect(yearToZone(2)).toBe('twilight')
    expect(yearToZone(3)).toBe('midnight')
    expect(yearToZone(4)).toBe('abyss')
  })
})

describe('ZONES', () => {
  it('has entries for all four years', () => {
    expect(Object.keys(ZONES)).toHaveLength(4)
  })

  it('each zone has all required color keys', () => {
    const requiredKeys = ['bg', 'accent', 'text', 'glow', 'particle']
    Object.values(ZONES).forEach((zone) => {
      requiredKeys.forEach((key) => {
        expect(zone.colors).toHaveProperty(key)
      })
    })
  })
})

describe('interpolateZoneColors', () => {
  it('returns surface colors at progress 0', () => {
    const result = interpolateZoneColors(0)
    expect(result.bg).toBe('#E8F4FD')
  })

  it('returns abyss colors at progress 1', () => {
    const result = interpolateZoneColors(1)
    expect(result.bg).toBe('#02020A')
  })

  it('returns an intermediate color at progress 0.5', () => {
    const result = interpolateZoneColors(0.5)
    expect(result.bg).not.toBe('#E8F4FD')
    expect(result.bg).not.toBe('#02020A')
    expect(result.bg).toMatch(/^#[0-9a-fA-F]{6}$/)
  })
})
