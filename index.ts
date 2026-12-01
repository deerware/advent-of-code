import dustyshed from './2026/01_Dusty_Shed/dustyshed';
import log from './log';


(async () => {
    try {
        await dustyshed();
    } catch (e) {
        log('Error:', (e as any).message);
    }
    setTimeout(() => { log('Exit') }, 60 * 60 * 1000);
})();