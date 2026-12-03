import log from '../../log'
import { colors } from '../../types'
import * as g from '../../global';

export default async function fulminatingfarmland() {
    log('Day 2: Fulminating Farmland');

    await g.run('2026/02_Fulminating_Farmland', [
        ['Part 1 test 1', part1, 'sampleData/sampleData0.txt', 16], // obbvb
        ['Part 1 test 2', part1, 'sampleData/sampleData1.txt', 11], // roygbv
        ['Part 1 test 3', part1, 'sampleData/sampleData2.txt', 30], // vbgyor
        ['Part 1 test 4', part1, 'sampleData/sampleData3.txt', 35], // vvvvvv
        ['Part 1', part1, 'input.txt', 3625],
        null,
        ['Part 2 test 1', part2, 'sampleData/sampleData4.txt', 32], // rybryb -> rrbbyy
        ['Part 2 test 2', part2, 'sampleData/sampleData5.txt', 33], // vrvbvg -> rvvvbg
        ['Part 2 test 3', part2, 'sampleData/sampleData6.txt', 55], // groovyyoyo
        ['Part 2 test 4', part2, 'sampleData/sampleData7.txt', 103], // roygbvroygbvroygbv
        ['Part 2', part2, 'input.txt', 6007],
    ], parseData);
}

const map = 'roygbv';
const maplen = map.length;

type Data = ReturnType<typeof parseData>;
function parseData(_data: string[]) {
    return _data[0];
}

async function part1(program: Data): Promise<number> {
    let lastPos = 0;
    let distance = 0;

    for (let i = 0; i < program.length; i++) {
        const pos = map.indexOf(program[i]);
        distance += pos - lastPos + (pos <= lastPos ? maplen : 0);
        lastPos = pos;
    }

    return distance;
}

async function part2(program: Data, startsAt = 'r'): Promise<number> {
    if (program[0] != startsAt) {
        const prevFirst = program[0];
        const first = program.indexOf(startsAt);

        program = replaceAt(program, 0, startsAt);
        program = replaceAt(program, first, prevFirst);
    }

    for (let i = 1; i < program.length - 1; i++) {
        const prev = program[i - 1];
        const current = program[i];
        let nb = prev;
        for (let j = 0; ; j = 1) { // No need to increment, does it help? Idk, idc.
            if (j)
                nb = nextBest(nb);

            const nbi = program.indexOf(nb, i);
            if (nbi < 0)
                continue; // Next best not found, search for next
            if (nbi == i)
                break; // Next best already in place

            program = replaceAt(program, i, nb);
            program = replaceAt(program, nbi, current);
            break;
        }
    }

    return part1(program);
}

function nextBest(instruction: string) {
    const i = map.indexOf(instruction);

    if (i == 0)
        return map[maplen - 1];

    return map[i - 1];
}

// https://stackoverflow.com/a/1431113
function replaceAt(text: string, index: number, replacement: string) {
    return text.substring(0, index) + replacement + text.substring(index + replacement.length);
}