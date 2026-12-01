import log from '../../log'
import { colors } from '../../types'
import * as g from '../../global';

export default async function dustyshed() {
    log('Day 1: Dusty Shed');

    await g.run('2026/01_Dusty_Shed', [
        ['Part 1 test 1', part1, 'sampleData1.txt', 186276],
        ['Part 1', part1, 'input.txt', null],
        false,
        ['Part 2 test 1', part2, 'sampleData2.txt', 0],
        ['Part 2', part2, 'input.txt', null],
    ], parseData);
}

type Data = ReturnType<typeof parseData>;
function parseData(_data: string[]) {
    const counts: { [id: string]: number } = {}

    for (const line of _data) {
        const id = parseInt(line);
        if (!counts[id])
            counts[id] = 1
        else
            counts[id]++;
    }

    console.log(counts);

    let sortedIds = (Object.keys(counts)).sort((a, b) => counts[b] - counts[a]);
    console.log(parseInt(sortedIds[0]) * parseInt(sortedIds[1]) * parseInt(sortedIds[2]));
    return parseInt(sortedIds[0]) * parseInt(sortedIds[1]) * parseInt(sortedIds[2]);
}

async function part1(data: Data): Promise<number> {
    return data;
}

async function part2(data: Data): Promise<number> {
    return -Infinity;
}