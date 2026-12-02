import dustyshed from './2026/01_Dusty_Shed/dustyshed';
import fulminatingfarmland from './2026/02_Fulminating_Farmland/fulminatingfarmland';
import log from './log';


(async () => {
    try {
        // await dustyshed();
        await fulminatingfarmland();
    } catch (e) {
        log('Error:', (e as any).message);
    }
    setTimeout(() => { log('Exit') }, 60 * 60 * 1000);
})();