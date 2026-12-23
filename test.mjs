// test.mjs - невеличкий скрипт для демонстрації того, що бібліотека "systeminformation" коректно встановлена та працює без помилок
// (.mjs - скрипт, який працює без ``"type": "module"`` у package.json)
import si from 'systeminformation';

const [cpu, mem, osInfo, time] = await Promise.all([
    si.cpu(),
    si.mem(),
    si.osInfo(),
    si.time(),
]);

console.log('CPU:', `${cpu.manufacturer} ${cpu.brand}, ${cpu.physicalCores} фіз. ядер / ${cpu.cores} потоків`);
console.log('RAM:', `${(mem.total / 1024 ** 3).toFixed(2)} ГіБ всього, ${(mem.available / 1024 ** 3).toFixed(2)} ГіБ доступно`);
console.log('OS:', `${osInfo.distro} ${osInfo.release}, kernel: ${osInfo.kernel}, arch: ${osInfo.arch}`);
console.log('Uptime:', `${Math.floor(time.uptime / 3600)} год`);
