import log from '../../log'
import { colors } from '../../types'
import * as g from '../../global';

export default async function foggyforest() {
    log('Day 3: Foggy Forest');

    await g.run('2026/03_Foggy_Forest', [
        ['Part 1 test 1', part1, 'sampleData1.txt', 1],
        ['Part 1 test 2', part1, 'sampleData2.txt', 1],
        ['Part 1 test 3', part1, 'sampleData3.txt', 1],
        ['Part 1 test 4', part1, 'sampleData4.txt', 2],
        ['Part 1 test 5', part1, 'sampleData5.txt', 2],
        ['Part 1 test 6', part1, 'sampleData6.txt', 5],
        ['Part 1 test 7', part1, 'sampleData7.txt', 30],
        ['Part 1', part1, 'input.txt', 392],
        false,
        ['Part 2 test 1', part2, 'sampleData2.txt', 0],
        ['Part 2', part2, 'input.txt', null],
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
                break;

            let nextC = c;
            while (true) {
                nextC = row.indexOf(TREE, nextC + 1);
                if (nextC < 0)
                    break;

                const nextR = data[r + (nextC - c)]
                if (!nextR)
                    break;

                if (nextR[c] === TREE && nextR[nextC] === TREE)
                    trees++;
            }
        }
    }
    return trees;
}

async function part2(data: Data): Promise<number> {
    return -Infinity;
}