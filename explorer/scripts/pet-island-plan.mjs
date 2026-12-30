import { Box3, Vector3 } from '../dist/vendor/three.module.js';
import { createPetCabin } from '../dist/pet-cabin.js';
import { coastalPoint, createPetOcean, createPetTerrain, createPetTerrainSampler } from '../dist/pet-coast.js';
import { PET_OBSTACLES, PET_START } from '../dist/pet-life.mjs';
import { createPetPath } from '../dist/pet-path.js';
import { PET_TREE_SITES } from '../dist/pet-tree-sites.mjs';

const scale = 35;
const mapX = x => 522 + x * scale;
const mapY = z => 458 + z * scale;
const number = value => Number(value.toFixed(2));
const point = ({ x, z }) => `${number(mapX(x))},${number(mapY(z))}`;
const polygon = points => points.map(point).join(' ');

export function renderPetIslandPlan() {
  const ground = createPetTerrainSampler(createPetTerrain()).heightAt;
  const water = createPetOcean(ground).mesh.position.y;
  const sampleCount = 224;
  const headings = Array.from({ length: sampleCount }, (_, index) => index * 2 * Math.PI / sampleCount);
  const shore = headings.map(angle => {
    let aboveWater = 0.48;
    let belowWater = 1;
    // Follow the same terrain-water intersection as the scene's foam.
    for (let step = 0; step < 16; step++) {
      const middle = (aboveWater + belowWater) / 2;
      const { x, z } = coastalPoint(angle, middle);
      if (ground(x, z) > water) aboveWater = middle;
      else belowWater = middle;
    }
    return coastalPoint(angle, (aboveWater + belowWater) / 2);
  });
  const lawn = headings.map(angle => coastalPoint(angle, 0));

  const site = PET_OBSTACLES[0];
  const { house, door } = createPetCabin(site.x, ground(site.x, site.z), site.z);
  house.updateMatrixWorld(true);
  const walls = house.children.find(child => child.geometry?.type === 'ExtrudeGeometry');
  const bounds = new Box3().setFromObject(walls);
  const left = number(mapX(bounds.min.x));
  const top = number(mapY(bounds.min.z));
  const width = number((bounds.max.x - bounds.min.x) * scale);
  const height = number((bounds.max.z - bounds.min.z) * scale);
  const entrance = door.getWorldPosition(new Vector3());
  const doorX = number(mapX(entrance.x));
  const doorY = number(mapY(entrance.z));

  const { placements } = createPetPath(site, ground);
  const stones = placements.map(({ x, z, width: stoneWidth }) =>
    `<circle cx="${number(mapX(x))}" cy="${number(mapY(z))}" r="${number(stoneWidth * scale * 0.74)}"/>`);
  const trees = PET_TREE_SITES.map(({ x, z, spread }) =>
    `<use href="#tree" transform="translate(${point({ x, z })}) scale(${spread})"/>`);
  const pathCenter = placements[Math.floor(placements.length / 2)];
  const pathLabelX = number(mapX(pathCenter.x));
  const pathLabelY = number(mapY(pathCenter.z) - 48);
  const shoreLabelAnchor = shore.slice(Math.round(sampleCount * 0.35), sampleCount / 2)
    .find(({ z }) => mapY(z) <= 680);
  const startX = mapX(PET_START.x);
  const startY = number(mapY(PET_START.z));

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 820" role="img" aria-labelledby="plan-title" aria-describedby="plan-description" xml:lang="zh-CN">
  <title id="plan-title">蓝岛宠物岛平面图</title>
  <desc id="plan-description">从上往下看，小屋位于左上。门前的 ${placements.length} 块踏石弯向草地中央，宠物起点在最后一块踏石下方。${PET_TREE_SITES.length} 棵树沿草地两侧和上方分布，海岸围住整座岛。</desc>
  <defs>
    <g id="tree">
      <circle r="25" fill="#6b9d92" stroke="#3c7169" stroke-width="2"/>
      <circle cx="-7" cy="-7" r="13" fill="#86b6a8"/>
      <circle r="3.5" fill="#2e645f"/>
    </g>
  </defs>
  <rect width="1080" height="820" fill="#e6f2f7"/>
  <polygon id="shore" points="${polygon(shore)}" fill="#dce9e3" stroke="#7aaabb" stroke-width="3"/>
  <polygon id="lawn" points="${polygon(lawn)}" fill="#b9d9cd" stroke="#91b9ad" stroke-width="2"/>
  <g id="grove">${trees.join('')}</g>
  <g id="cabin">
    <rect x="${left}" y="${top}" width="${width}" height="${height}" rx="7" fill="#52738a" stroke="#315773" stroke-width="3"/>
    <path d="M${left + 10} ${top + 13}h${width - 20}" fill="none" stroke="#7e9fb0" stroke-width="3" stroke-linecap="round"/>
    <path d="M${doorX - 9} ${doorY}h18" fill="none" stroke="#f6fbfd" stroke-width="5" stroke-linecap="round"/>
  </g>
  <g id="stepping-stones" fill="#8ca6ad" stroke="#4e7380" stroke-width="1.6">${stones.join('')}</g>
  <circle id="start" cx="${startX}" cy="${startY}" r="11" fill="#195789" stroke="#f8fcfe" stroke-width="3"/>
  <g fill="#21465c" font-family="Microsoft YaHei UI, PingFang SC, Noto Sans CJK SC, sans-serif" font-size="32">
    <text x="54" y="82" font-size="44" font-weight="700">蓝岛宠物岛平面图</text>
    <text x="${doorX}" y="${number(top + height / 2 + 10)}" fill="#f6fbfd" text-anchor="middle">小屋</text>
    <text x="${pathLabelX}" y="${pathLabelY}" text-anchor="middle">踏石</text>
    <text x="${startX + 22}" y="${startY + 9}">宠物起点</text>
    <text x="716" y="468" text-anchor="middle">草地</text>
    <text x="72" y="690">水岸</text>
  </g>
  <g fill="none" stroke="#557e8a" stroke-width="2" stroke-linecap="round">
    <path d="M${pathLabelX} ${pathLabelY + 9}v23"/>
    <path d="M148 680 L${point(shoreLabelAnchor)}"/>
  </g>
</svg>
`;
}
