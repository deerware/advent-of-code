import log from '../../log'
import { colors } from '../../types'
import * as g from '../../global';
import { replaceAt } from '../../helpers/str';

export default async function perilouspier() {
    log('Day 4: Perilous Pier');

    await g.run('2026/04_Perilous_Pier', [
        ['Part 1 test 1', part1, 'sampleData1.txt', 16],
        ['Part 1', part1, 'input.txt', 8048],
        null,
        ['Part 2 test 1', part2, 'sampleData2.txt', 16],
        ['Part 2', part2, 'input.txt', null],
    ], parseData);
}

type Data = ReturnType<typeof parseData>;
function parseData(_data: string[]) {
    return _data;
}

const SYMBOLS = 'roygbv';
const FIRST_SYMBOL = SYMBOLS[0];
const LAST_SYMBOL = SYMBOLS[SYMBOLS.length - 1];

async function part1(data: Data): Promise<number> {
    let instructions = 0;
    for (const line of data)
        instructions += resolve(line);

    return instructions;
}

async function part2(data: Data): Promise<number> {
    return part1([data.join('')]);
}

function resolve(line: string) {
    let pattern = '';

    do {
        pattern = getNextCode(pattern, line);
    } while (!matches(line, pattern))

    return pattern.length;
}

function getNextCode(code: string, line: string) {
    for (let i = 0; i < code.length; i++) {
        if (line[i] !== '?')
            continue

        if (code[i] == LAST_SYMBOL) {
            // console.log(`70 ${code} = replaceAt(${code}, ${i}, ${FIRST_SYMBOL});`)
            code = replaceAt(code, i, FIRST_SYMBOL);
            continue;
        }

        // console.log(`75 replaceAt(${code}, ${i}, SYMBOLS[SYMBOLS.indexOf(${code[i]}) + 1]); // ${SYMBOLS[SYMBOLS.indexOf(code[i]) + 1]}`)
        code = replaceAt(code, i, SYMBOLS[SYMBOLS.indexOf(code[i]) + 1]);
        return code;
    }

    if (line[code.length] == '?')
        code += FIRST_SYMBOL
    else
        code += line[code.length];

    return code;
}

function matches(input: string, pattern: string) {
    while (pattern.length < input.length)
        pattern += pattern;

    for (let i = 0; i < input.length; i++)
        if (input[i] != '?' && input[i] != pattern[i])
            return false;

    return true;
}