import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
writeFileSync('/output/' + readdirSync('/input')[0].slice(0, -2) + 'out', readFileSync('/input/' + readdirSync('/input')[0], 'utf8').replace(/([^\n])([^\n])/ug, '$2$1'));
