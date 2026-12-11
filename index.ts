import dustyshed from './2026/01_Dusty_Shed/dustyshed';
import fulminatingfarmland from './2026/02_Fulminating_Farmland/fulminatingfarmland';
import foggyforest from './2026/03_Foggy_Forest/foggyforest';
import perilouspier from './2026/04_Perilous_Pier/perilouspier';
import rhythmicfactory from './2026/05_Rhythmic_Factory/rhythmicfactory';
import obscuredairfield from './2026/06_Obscured_Airfield/obscuredairfield';
import lavaflows from './2026/07_Lava_Flows/lavaflows';
import wordpass from './2026/08_Word_Pass/wordpass';
import peacefulparlor from './2026/09_Peaceful_Parlor/peacefulparlor';
import icyexpanse from './2026/10_Icy_Expanse/icyexpanse';
import sprawlingwarehouse from './2026/11_Sprawling_Warehouse/sprawlingwarehouse';
import log from './log';


(async () => {
    try {
        // await dustyshed();
        // await fulminatingfarmland();
        // await foggyforest();
        // await perilouspier();
        // await rhythmicfactory();
        // await obscuredairfield();
        // await lavaflows(); 
        // await wordpass(); 
        // await peacefulparlor();
        // await icyexpanse();
        await sprawlingwarehouse();
    } catch (e) {
        log('Error:', (e as any).message);
    }
    setTimeout(() => { log('Exit') }, 15 * 1000);
})();