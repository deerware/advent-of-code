import log from '../../log'
import { colors } from '../../types'
import * as g from '../../global';
import { replaceAt } from '../../helpers/str';

export default async function perilouspier() {
    log('Day 4: Perilous Pier');

    await g.run('2026/04_Perilous_Pier', [
        ['Part 1 test 1', part1, 'sampleData1.txt', 16],
        ['Part 1', part1, 'input.txt', 8048],
        false,
        ['Part 2 test 1', part2, 'sampleData2.txt', 0],
        ['Part 2', part2, 'input.txt', null],
    ], parseData);
}

type Data = ReturnType<typeof parseData>;
function parseData(_data: string[]) {
    return _data;
}

const VALID = 'roygbv';

async function part1(data: Data): Promise<number> {
    let instructions = 0;
    for (const line of data)
        instructions += resolve(line);

    return instructions;
}

async function part2(data: Data): Promise<number> {
    return -Infinity;
}

function resolve(line: string) {
    let pattern = '';

    do {
        pattern = getNextCode(pattern);
    } while (!matches(line, pattern))

    return pattern.length;
}

function getNextCode(code: string) {
    let pos = code.length;
    while (true) {
        pos -= 1;
        if (pos < 0)
            return 'r' + code;

        const char = code[pos];
        if (VALID.indexOf(char) < 5)
            return replaceAt(code, pos, VALID[VALID.indexOf(char) + 1]);

        code = replaceAt(code, pos, 'r');
    }
}

function matches(input: string, pattern: string) {
    while (pattern.length < input.length)
        pattern += pattern;

    for (let i = 0; i < input.length; i++)
        if (input[i] != '?' && input[i] != pattern[i])
            return false;

    return true;
}