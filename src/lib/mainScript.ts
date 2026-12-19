import si from 'systeminformation';

// Попередній код. Спроба №1
// Code starts here
// let SysInfo: { [key: string]: string } = {"user": "user", "os": "os", "cpu": "cpu", "memory": "memory"};
// for (const [key, value] of Object.entries(SysInfo)) {
//     let keyValue = (`${key}: ${value}`);
// }
// let keyValue.key: HTMLElement = document.getElementById('user') as HTMLElement;

// function getSysInfo(SysInfo: string[]): any {

// }


// Попередній код. Спроба №2
// const cpu: HTMLElement = document.getElementById('cpu') as HTMLElement;
// if (cpu: any) {
//     cpu.innerHTML = si.cpu();
// }

async function main() {
    try {
        const [
            os,
            system,
            board,
            bios,
            cpu,
            memory,
            graphics,
            disks,
            filesystems,
        ] = await Promise.all([
            si.osInfo(),
            si.system(),
            si.baseboard(),
            si.bios(),
            si.cpu(),
            si.mem(),
            si.graphics(),
            si.diskLayout(),
            si.fsSize(),
        ])
    }
    catch (error) {
        console.error('Не вдалося отримати дані системи: ', error);
    }
}

main();
