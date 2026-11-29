import {readFileSync,writeFileSync} from 'node:fs';
import {inflateSync,deflateSync} from 'node:zlib';
// Produce a native iOS touch icon from the existing approved owl, without dependencies.
const svg=readFileSync(process.argv[2]??'public/icon.svg','utf8');
const source=Buffer.from(svg.match(/data:image\/png;base64,([A-Za-z0-9+/=]+)/)[1],'base64');
const w=source.readUInt32BE(16),h=source.readUInt32BE(20),depth=source[24];
if((depth!==4&&depth!==8)||source[25]!==3||source[28]!==0||w>180||h>180)throw Error('Unexpected owl PNG format');
let alpha=Buffer.alloc(256,255),data=[];
for(let p=8;p+12<=source.length;){const n=source.readUInt32BE(p),type=source.toString('ascii',p+4,p+8),b=source.subarray(p+8,p+8+n);if(type==='tRNS')b.copy(alpha);if(type==='IDAT')data.push(b);p+=n+12;}
const raw=inflateSync(Buffer.concat(data)),stride=Math.ceil(w*depth/8),pixels=Buffer.alloc((180*3+1)*180);let previous=Buffer.alloc(stride);
const paeth=(a,b,c)=>{const p=a+b-c,da=Math.abs(p-a),db=Math.abs(p-b),dc=Math.abs(p-c);return da<=db&&da<=dc?a:db<=dc?b:c};
for(let y=0;y<h;y++){const filter=raw[y*(stride+1)],line=Buffer.alloc(stride);if(filter>4)throw Error('Unexpected filter');for(let x=0;x<stride;x++){const a=x?line[x-1]:0,b=previous[x],c=x?previous[x-1]:0;line[x]=(raw[y*(stride+1)+1+x]+[0,a,b,Math.floor((a+b)/2),paeth(a,b,c)][filter])&255;}for(let x=0;x<w;x++){const index=depth===8?line[x]:x%2?line[x>>1]&15:line[x>>1]>>4,k=alpha[index]/255,offset=(y+Math.floor((180-h)/2))*541+1+(x+Math.floor((180-w)/2))*3;[246,239,227].forEach((v,i)=>pixels[offset+i]=Math.round(v*k));}previous=line;}
function chunk(type,bytes){const tag=Buffer.from(type),buf=Buffer.concat([tag,bytes]);let crc=0xffffffff;for(const b of buf){crc^=b;for(let j=0;j<8;j++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}const header=Buffer.alloc(4),tail=Buffer.alloc(4);header.writeUInt32BE(bytes.length);tail.writeUInt32BE((crc^0xffffffff)>>>0);return Buffer.concat([header,buf,tail]);}
const hdr=Buffer.alloc(13);hdr.writeUInt32BE(180,0);hdr.writeUInt32BE(180,4);hdr[8]=8;hdr[9]=2;writeFileSync(process.argv[3]??'public/icon-dark-180.png',Buffer.concat([source.subarray(0,8),chunk('IHDR',hdr),chunk('IDAT',deflateSync(pixels)),chunk('IEND',Buffer.alloc(0))]));
