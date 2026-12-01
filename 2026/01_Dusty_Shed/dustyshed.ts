import log from '../../log'
import { colors } from '../../types'
import * as g from '../../global';

export default async function dustyshed() {
    log('Day 1: Dusty Shed');

    await g.run('2026/01_Dusty_Shed', [
        ['Part 1 test 1', part1, 'sampleData1.txt', 186276],
        ['Part 1', part1, 'input.txt', 236505828],
        null,
        ['Part 2 test 1', part2, 'sampleData1.txt', 193050],
        ['Part 2', part2, 'input.txt', 275757876],
    ], parseData);
}

type Data = ReturnType<typeof parseData>;
function parseData(_data: string[]) {
    const counts: { [id: string]: number } = {}

    for (const id of _data)
        counts[id] = (counts[id] ?? 0) + 1

    return (Object.keys(counts)).sort((a, b) => counts[b] - counts[a]);
}

async function part1(data: Data): Promise<number> {
    return part0(data);
}

async function part2(data: Data): Promise<number> {
    return part0(data, true);
}

function part0(sortedIds: string[], last = false, take = 3) {
    let result = 1;
    const lastI = sortedIds.length - 1;

    for (let i = 0; i < take; i++)
        result *= parseInt(last ? sortedIds[lastI - i] : sortedIds[i]);

    return result;
}