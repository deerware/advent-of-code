import log from '../../log'
import { colors } from '../../types'
import * as g from '../../global';
import { isWithinBounds, pos, tile } from '../../helpers/map/map2D';

export default async function foggyforest() {
    log('Day 3: Foggy Forest');

    await g.run('2026/03_Foggy_Forest', [
        ['Part 1 test 1', part1, 'sampleData/sampleData1.txt', 1],
        ['Part 1 test 2', part1, 'sampleData/sampleData2.txt', 1],
        ['Part 1 test 3', part1, 'sampleData/sampleData3.txt', 1],
        ['Part 1 test 4', part1, 'sampleData/sampleData4.txt', 2],
        ['Part 1 test 5', part1, 'sampleData/sampleData5.txt', 2],
        ['Part 1 test 6', part1, 'sampleData/sampleData6.txt', 5],
        ['Part 1 test 7', part1, 'sampleData/sampleData7.txt', 30],
        ['Part 1', part1, 'input.txt', 392],
        null,
        ['Part 2 test 0', part2, 'sampleData/sampleData1.txt', 1],
        ['Part 2 test 1', part2, 'sampleData/sampleData8.txt', 1],
        ['Part 2 test 2', part2, 'sampleData/sampleData9.txt', 1],
        ['Part 2 test 3', part2, 'sampleData/sampleData10.txt', 6],
        ['Part 2 test 4', part2, 'sampleData/sampleData11.txt', 5],
        ['Part 2 test 5', part2, 'sampleData/sampleData12.txt', 196],
        ['Part 2', part2, 'input.txt', 1976],
    ], parseData);
}

type Data = ReturnType<typeof parseData>;
function parseData(_data: string[]) {
    return _data;
}

const TREE = '#';

async function part1(data: Data): Promise<number> {
    let trees = 0;
    for (let r = 0; r < data.length; r++) {
        const row = data[r];

        let c = -1;
        while (true) {
            c = row.indexOf(TREE, c + 1);
            if (c < 0)
                break; // No (more) trees in this row

            let nextC = c;
            while (true) {
                nextC = row.indexOf(TREE, nextC + 1);
                if (nextC < 0)
                    break; // No more trees in row

                const nextR = data[r + (nextC - c)]
                if (!nextR)
                    break; // Not enough rows to make a square

                if (nextR[c] === TREE && nextR[nextC] === TREE)
                    trees++;
            }
        }
    }
    return trees;
}

async function part2(data: Data): Promise<number> {
    let trees = 0;
    for (let r = 0; r < data.length; r++) {
        const row = data[r];

        let c = -1;
        while (true) {
            c = row.indexOf(TREE, c + 1);
            if (c < 0)
                break; // No (more) trees in this row

            for (let size = 1; size < row.length; size++) {
                for (let rot = 0; rot < size; rot++) {
                    const edges = findEdges(data, [r, c], size, rot);
                    if (!edges)
                        continue; // There are not enought rows or columns to make a square at this setup.

                    if (allTrees(data, edges))
                        trees++;
                }
            }
        }
    }
    return trees;
}

function findEdges(map: string[], [r, c]: [number, number], size: number, rotation: number = 0) {
    const edges = [
        [r + rotation, c + size - rotation], // Top right
        [r + size - rotation, c - rotation], // Bottom left
        [r + size, c + size - 2 * rotation] // Bottom right
    ];

    for (const edge of edges)
        if (!isWithinBounds(pos(edge, true), map))
            return false; // Edge outside of map

    return edges;
}

function allTrees(map: string[], edges: number[][]) {
    for (const edge of edges)
        if (tile(map, pos(edge, true)) !== TREE)
            return false;

    return true;
}