import log from '../../log'
import { colors } from '../../types'
import * as g from '../../global';
import { isNoSubstitutionTemplateLiteral, OperationCanceledException } from 'typescript';
import { matchFromAbsolutePaths } from 'tsconfig-paths';

export default async function rhythmicfactory() {
    log('Day 5: Rhythmic Factory');

    await g.run('2026/05_Rhythmic_Factory', [
        ['Part 1 test 1', part1, 'sampleData1.txt', 4268],
        ['Part 1', part1, 'input.txt', 18957],
        false,
        ['Part 2 test 1', part2, 'sampleData2.txt', 0],
        ['Part 2', part2, 'input.txt', null],
    ], parseData);
}

enum OPERATIONS {
    APPEND,
    MULTIPLY,
    DIVIDE,
    TRANSFORM,
    OCTAL,
    BKSP
}

type Button =
    { type: OPERATIONS.APPEND | OPERATIONS.MULTIPLY | OPERATIONS.DIVIDE, num: number } |
    { type: OPERATIONS.TRANSFORM, from: number, to: number } |
    { type: OPERATIONS.OCTAL | OPERATIONS.BKSP };

type Data = ReturnType<typeof parseData>;
function parseData(_data: string[]) {
    const _buttons = _data[0].split(" ")
    const buttons: Button[] = [];
    for (const button of _buttons)
        buttons.push(parseButton(button));

    return buttons;
}

async function part1(data: Data): Promise<number> {
    const reachable = new Set<number>();

    for (let b1 = 0; b1 < data.length; b1++) {
        for (let b2 = -1; b2 < data.length; b2++) {
            for (let b3 = -1; b3 < data.length; b3++) {
                let num = 0;
                num = pressButton(num, data[b1]);
                if (b2 >= 0)
                    num = pressButton(num, data[b2]);
                if (b3 >= 0)
                    num = pressButton(num, data[b3]);
                reachable.add(num);
            }
        }
    }

    let sum = 0;
    for (const num of reachable.values())
        sum += num;

    return sum;
}

async function part2(data: Data): Promise<number> {
    return -Infinity;
}

function parseButton(button: string): Button {
    if (button === '[oct]')
        return { type: OPERATIONS.OCTAL };
    if (button === '[bksp]')
        return { type: OPERATIONS.BKSP };

    if (button.includes('->')) {
        var parts = button.split('->');
        return { type: OPERATIONS.TRANSFORM, from: parseInt(parts[0].substring(1)), to: parseInt(parts[1]) };
    }

    if (button.startsWith('[*'))
        return { type: OPERATIONS.MULTIPLY, num: parseInt(button.substring(2)) }
    if (button.startsWith('[/')) {
        const num = parseInt(button.substring(2));
        if (num === 0)
            throw new Error('Invalid button: ' + button);

        return { type: OPERATIONS.DIVIDE, num }
    }

    const num = parseInt(button.substring(1));
    if (!isNaN(num))
        return { type: OPERATIONS.APPEND, num }

    throw new Error('Invalid button: ' + button);
}

function pressButton(number: number, button: Button) {
    switch (button.type) {
        case OPERATIONS.APPEND:
            return number * 10 + button.num;

        case OPERATIONS.MULTIPLY:
            return number * button.num;

        case OPERATIONS.DIVIDE:
            return Math.floor(number / button.num);

        case OPERATIONS.BKSP:
            return Math.floor(number / 10);

        case OPERATIONS.OCTAL:
            return parseInt(number.toString(8));

        case OPERATIONS.TRANSFORM:
            return parseInt(number.toString().split(button.from.toString()).join(button.to.toString()));
    }
}