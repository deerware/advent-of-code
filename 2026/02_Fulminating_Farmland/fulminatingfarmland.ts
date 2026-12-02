import log from '../../log'
import { colors } from '../../types'
import * as g from '../../global';

export default async function fulminatingfarmland() {
    log('Day 2: Fulminating Farmland');

    await g.run('2026/02_Fulminating_Farmland', [
        ['Part 1 test 1', part1, 'sampleData0.txt', 16],
        ['Part 1 test 2', part1, 'sampleData1.txt', 11],
        ['Part 1 test 3', part1, 'sampleData2.txt', 30],
        ['Part 1 test 4', part1, 'sampleData3.txt', 35],
        ['Part 1', part1, 'input.txt', 3625],
        false,
        ['Part 2 test 1', part2, 'sampleData1.txt', 0],
        ['Part 2', part2, 'input.txt', null],
    ], parseData);
}

type Data = ReturnType<typeof parseData>;
function parseData(_data: string[]) {
    return _data[0];
}

async function part1(program: Data): Promise<number> {
    const map = 'roygbv';
    let maplen = map.length;
    let lastPos = 0;
    let distance = 0;

    for (let i = 0; i < program.length; i++) {
        const ins = program[i];
        const pos = map.indexOf(ins);
        if (pos <= lastPos)
            distance += maplen - lastPos + pos;
        else
            distance += pos - lastPos;

        lastPos = pos;
    }

    return distance;
}

async function part2(program: Data): Promise<number> {
    return -Infinity;
}