import fs from 'fs';
import path from 'path';

const dataDir = path.join(process.cwd(), 'data');

function readJsonFile(filename: string) {
  const filePath = path.join(dataDir, filename);
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw);
}

function writeJsonFile(filename: string, data: any) {
  const filePath = path.join(dataDir, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

export function getTherapists() {
  return readJsonFile('therapists.json');
}

export function saveTherapists(data: any) {
  writeJsonFile('therapists.json', data);
}

export function getCourses() {
  return readJsonFile('courses.json');
}

export function saveCourses(data: any) {
  writeJsonFile('courses.json', data);
}

export function getOptions() {
  return readJsonFile('options.json');
}

export function saveOptions(data: any) {
  writeJsonFile('options.json', data);
}

export function getPricingInfo() {
  return readJsonFile('pricing-info.json');
}

export function savePricingInfo(data: any) {
  writeJsonFile('pricing-info.json', data);
}

export function getRecruit() {
  return readJsonFile('recruit.json');
}

export function saveRecruit(data: any) {
  writeJsonFile('recruit.json', data);
}

export function getSiteSettings() {
  return readJsonFile('site-settings.json');
}

export function saveSiteSettings(data: any) {
  writeJsonFile('site-settings.json', data);
}
