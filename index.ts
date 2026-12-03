import dustyshed from './2026/01_Dusty_Shed/dustyshed';
import fulminatingfarmland from './2026/02_Fulminating_Farmland/fulminatingfarmland';
import foggyforest from './2026/03_Foggy_Forest/foggyforest';
import log from './log';


(async () => {
    try {
        // await dustyshed();
        // await fulminatingfarmland();
        await foggyforest();
    } catch (e) {
        log('Error:', (e as any).message);
    }
    setTimeout(() => { log('Exit') }, 15 * 1000);
})();