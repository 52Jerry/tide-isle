import { PET_COATS, PET_SPECIES } from './pet-life.mjs';

export function hallPetProfile(value) {
  if (typeof value?.name !== 'string' || !value.name.trim() || [...value.name.trim()].length > 20
      || !PET_SPECIES.includes(value.species) || !Object.hasOwn(PET_COATS, value.coat)
      || !['curious', 'calm'].includes(value.personality)) return null;
  return { name: value.name.trim(), species: value.species, coat: value.coat, personality: value.personality };
}

export function hallPetDescription(pet) {
  return `${PET_COATS[pet.coat].name}${pet.species === 'cat' ? '小猫' : '小狗'}`;
}
