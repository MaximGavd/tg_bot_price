import { createCanvas, loadImage } from 'canvas';
import fs from 'fs';

async function changePrice(iamgePath) {
    const img = await loadImage(iamgePath);
    const canvas = createCanvas(img.width, img.height);
    const ctx = canvas.getContext('2d');

    ctx.drawImage(img, 0, 0);
    const gradient = ctx.createLinearGradient(10, 0, 200, 0);
    gradient.addColorStop(0, 'green');  // начало градиента
    gradient.addColorStop(1, 'lightgreen'); // конец градиента
    ctx.font = '130px Arial Bold';
    ctx.fillStyle = '#44BBC3';
    ctx.fillText('$12,000', 250 , 280);

    try {
        fs.writeFileSync(`images/output.png`, canvas.toBuffer('image/png'));
        console.log('All is done ! ');
    } catch (e) {
        console.log(e);
    }
}

export {changePrice};