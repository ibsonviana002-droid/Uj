import { jsPDF } from 'jspdf';
import { GALLERY_PIZZAS, SITE_CONFIG } from '../data/siteConfig';
import { MENU_CATEGORIES, MENU_ITEMS, RODIZIO_DATA, formatBRL } from '../data/menuData';

const COLORS = {
  charcoal: [20, 5, 7] as [number, number, number],
  wine: [80, 4, 15] as [number, number, number],
  wineLight: [107, 15, 26] as [number, number, number],
  cream: [251, 247, 240] as [number, number, number],
  creamDark: [232, 218, 198] as [number, number, number],
  gold: [232, 176, 75] as [number, number, number],
  goldSoft: [255, 224, 154] as [number, number, number],
  textDark: [20, 5, 7] as [number, number, number],
  textMuted: [92, 68, 70] as [number, number, number],
  white: [255, 255, 255] as [number, number, number],
  waGreen: [37, 211, 102] as [number, number, number],
};

async function loadImageAsDataUrl(src: string): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const maxDim = 900;
        const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
        canvas.width = Math.max(1, Math.round((img.naturalWidth || 800) * scale));
        canvas.height = Math.max(1, Math.round((img.naturalHeight || 600) * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawCreamBackground(doc: jsPDF, w: number, h: number) {
  doc.setFillColor(...COLORS.cream);
  doc.rect(0, 0, w, h, 'F');
}

function drawPageFooter(doc: jsPDF, w: number, h: number, pageNum: number) {
  doc.setDrawColor(...COLORS.creamDark);
  doc.setLineWidth(0.3);
  doc.line(12, h - 13, w - 12, h - 13);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.textMuted);
  doc.text(
    `${SITE_CONFIG.brandName} · ${SITE_CONFIG.address.street}, Santa Mônica · WhatsApp ${SITE_CONFIG.whatsappNumber}`,
    12,
    h - 8
  );
  doc.text(`Página ${pageNum}`, w - 12, h - 8, { align: 'right' });
}

export async function buildBibiPdfDocument(): Promise<jsPDF> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const W = doc.internal.pageSize.getWidth(); // 210
  const H = doc.internal.pageSize.getHeight(); // 297
  const margin = 12;
  const contentW = W - margin * 2;

  // Pré-carrega fotos apetitosas em paralelo
  const photoUrls = [
    SITE_CONFIG.cheesePullImage,
    '/src/assets/images/pizza_pepperoni_hot_honey_1797609703426.jpg',
    '/src/assets/images/gourmet_burrata_pizza_1797606794192.jpg',
    '/src/assets/images/pizza_doce_nutella_morango_1797609705939.jpg',
    '/src/assets/images/calzone_pistache_italiano_1797609706257.jpg',
    '/src/assets/images/drinks_italian_aperol_bramble_1797609705612.jpg',
  ];
  const loadedPhotos = await Promise.all(photoUrls.map(loadImageAsDataUrl));

  // =========================================================================
  // PÁGINA 1: CAPA EDITORIAL
  // =========================================================================
  doc.setFillColor(...COLORS.charcoal);
  doc.rect(0, 0, W, H, 'F');

  // Moldura dourada dupla elegante
  doc.setDrawColor(...COLORS.gold);
  doc.setLineWidth(0.6);
  doc.rect(9, 9, W - 18, H - 18);
  doc.setLineWidth(0.2);
  doc.rect(11.5, 11.5, W - 23, H - 23);

  // Topo
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLORS.goldSoft);
  doc.text('SANTA MÔNICA · FLORIANÓPOLIS', margin + 6, 23);
  doc.text(SITE_CONFIG.instagramHandle.toUpperCase(), W - margin - 6, 23, { align: 'right' });

  doc.setDrawColor(...COLORS.gold);
  doc.setLineWidth(0.35);
  doc.line(margin + 6, 27, W - margin - 6, 27);

  // Título principal
  doc.setFont('times', 'italic');
  doc.setFontSize(22);
  doc.setTextColor(...COLORS.goldSoft);
  doc.text('La vera pizza napoletana', W / 2, 54, { align: 'center' });

  doc.setFont('times', 'bold');
  doc.setFontSize(48);
  doc.setTextColor(...COLORS.gold);
  doc.text('BIBI - PIZZA', W / 2, 74, { align: 'center' });

  doc.setFont('times', 'italic');
  doc.setFontSize(17);
  doc.setTextColor(...COLORS.cream);
  doc.text('"Dove ogni fetta racconta una storia."', W / 2, 87, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(235, 225, 210);
  const heroDesc = doc.splitTextToSize(
    'Massa de longa fermentação (72h), farinha 00 italiana, molho pelati San Marzano e forno a 480°C. Rodízio completo e cardápio à la carte em Florianópolis.',
    146
  );
  doc.text(heroDesc, W / 2, 100, { align: 'center' });

  // Grade de 2 fotos grandes na capa
  const coverImgW = (contentW - 16) / 2;
  const coverImgH = coverImgW * 0.75;
  const coverY = 122;
  if (loadedPhotos[0]) {
    doc.addImage(loadedPhotos[0], 'JPEG', margin + 5, coverY, coverImgW, coverImgH);
  }
  if (loadedPhotos[1]) {
    doc.addImage(loadedPhotos[1], 'JPEG', margin + 11 + coverImgW, coverY, coverImgW, coverImgH);
  }
  doc.setDrawColor(...COLORS.gold);
  doc.setLineWidth(0.5);
  doc.rect(margin + 5, coverY, coverImgW, coverImgH);
  doc.rect(margin + 11 + coverImgW, coverY, coverImgW, coverImgH);

  // Bloco de destaque de Rodízio na capa
  const badgeY = coverY + coverImgH + 14;
  doc.setFillColor(...COLORS.wine);
  doc.roundedRect(margin + 10, badgeY, contentW - 20, 32, 4, 4, 'F');
  doc.setDrawColor(...COLORS.gold);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin + 10, badgeY, contentW - 20, 32, 4, 4, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLORS.goldSoft);
  doc.text('RODÍZIO NAPOLETANO COMPLETO', W / 2, badgeY + 9, { align: 'center' });

  doc.setFont('times', 'bold');
  doc.setFontSize(19);
  doc.setTextColor(...COLORS.white);
  doc.text(
    `Adulto: ${formatBRL(RODIZIO_DATA.priceAdult)}   |   5 a 9 anos: ${formatBRL(RODIZIO_DATA.priceChild)}`,
    W / 2,
    badgeY + 20,
    { align: 'center' }
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(235, 225, 210);
  doc.text(
    'Pizzas salgadas, entradas, massas artesanais e pizzas doces',
    W / 2,
    badgeY + 27.5,
    { align: 'center' }
  );

  // Rodapé da capa com WhatsApp oficial
  doc.setDrawColor(...COLORS.gold);
  doc.setLineWidth(0.35);
  doc.line(margin + 6, H - 46, W - margin - 6, H - 46);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.waGreen);
  doc.text(`WhatsApp Oficial: ${SITE_CONFIG.whatsappNumber}`, W / 2, H - 37, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.cream);
  doc.text(SITE_CONFIG.hours, W / 2, H - 30, { align: 'center' });
  doc.setFontSize(8.2);
  doc.setTextColor(215, 200, 185);
  doc.text(SITE_CONFIG.address.full, W / 2, H - 23.5, { align: 'center' });

  // =========================================================================
  // PÁGINA 2: NOSSA MASSA, GALERIA E RODÍZIO COMPLETO
  // =========================================================================
  doc.addPage();
  drawCreamBackground(doc, W, H);
  let y = 18;

  doc.setFont('times', 'italic');
  doc.setFontSize(15);
  doc.setTextColor(...COLORS.wineLight);
  doc.text('Tradizione & passione', margin, y);
  y += 8;

  doc.setFont('times', 'bold');
  doc.setFontSize(24);
  doc.setTextColor(...COLORS.textDark);
  doc.text('Nossa Massa & Destaques', margin, y);
  y += 3;

  doc.setDrawColor(...COLORS.wine);
  doc.setLineWidth(0.7);
  doc.line(margin, y, W - margin, y);
  y += 7;

  // 3 pilares
  const pillarW = (contentW - 8) / 3;
  const pillars = [
    {
      num: '01.',
      title: 'Longa Fermentação',
      meta: '72 horas',
      text: 'Descanso lento em temperatura controlada para massa leve, aerada e de fácil digestão.',
    },
    {
      num: '02.',
      title: 'Farinha 00 Italiana',
      meta: 'Moagem extrafina',
      text: 'Trigo importado nobre que garante borda alta leopardada e crocância delicada.',
    },
    {
      num: '03.',
      title: 'Pelati Italiano',
      meta: 'San Marzano',
      text: 'Tomates pelati triturados com flor de sal e azeite extravirgem.',
    },
  ];

  pillars.forEach((p, idx) => {
    const px = margin + idx * (pillarW + 4);
    doc.setFillColor(...COLORS.white);
    doc.setDrawColor(...COLORS.creamDark);
    doc.setLineWidth(0.35);
    doc.roundedRect(px, y, pillarW, 30, 3, 3, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.wineLight);
    doc.text(`${p.meta.toUpperCase()} · ${p.num}`, px + 4, y + 6.5);

    doc.setFont('times', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(...COLORS.textDark);
    doc.text(p.title, px + 4, y + 13);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.textMuted);
    doc.text(doc.splitTextToSize(p.text, pillarW - 8), px + 4, y + 18.5);
  });

  y += 38;

  // Grade 3x2 Galeria
  doc.setFont('times', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(...COLORS.wine);
  doc.text('Galeria de dar água na boca', margin, y);
  y += 5;

  const gGap = 4;
  const gW = (contentW - gGap * 2) / 3;
  const gImgH = gW * 0.68;
  GALLERY_PIZZAS.forEach((g, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const gx = margin + col * (gW + gGap);
    const gy = y + row * (gImgH + 15);

    doc.setFillColor(...COLORS.white);
    doc.setDrawColor(...COLORS.creamDark);
    doc.setLineWidth(0.3);
    doc.roundedRect(gx, gy, gW, gImgH + 11.5, 2.5, 2.5, 'FD');

    const imgData = loadedPhotos[idx];
    if (imgData) {
      doc.addImage(imgData, 'JPEG', gx, gy, gW, gImgH);
    } else {
      doc.setFillColor(...COLORS.wine);
      doc.rect(gx, gy, gW, gImgH, 'F');
    }

    doc.setFont('times', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...COLORS.textDark);
    doc.text(g.title, gx + 2.5, gy + gImgH + 5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(...COLORS.textMuted);
    const subLines = doc.splitTextToSize(g.subtitle, gW - 5);
    doc.text(subLines[0] || '', gx + 2.5, gy + gImgH + 9);
  });

  y += (gImgH + 15) * 2 + 4;

  // Bloco completo do Rodízio
  const rodBoxH = H - y - 20;
  doc.setFillColor(...COLORS.wine);
  doc.roundedRect(margin, y, contentW, Math.max(82, rodBoxH), 4, 4, 'F');

  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...COLORS.white);
  doc.text('Rodízio Napoletano BIBI', margin + 7, y + 11);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.goldSoft);
  doc.text(
    `Adulto: ${formatBRL(RODIZIO_DATA.priceAdult)}  ·  Infantil (${RODIZIO_DATA.childAgeRange}): ${formatBRL(RODIZIO_DATA.priceChild)}`,
    W - margin - 7,
    y + 11,
    { align: 'right' }
  );

  doc.setDrawColor(...COLORS.gold);
  doc.setLineWidth(0.35);
  doc.line(margin + 7, y + 15, W - margin - 7, y + 15);

  let ry = y + 22;
  const colW = (contentW - 22) / 2;
  RODIZIO_DATA.sections.forEach((sec, idx) => {
    const col = idx % 2;
    if (col === 0 && idx > 0) {
      ry += 30;
    }
    const rx = margin + 7 + col * (colW + 8);
    doc.setFont('times', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...COLORS.goldSoft);
    doc.text(sec.title, rx, ry);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(248, 240, 232);
    const listText = doc.splitTextToSize(sec.items.join(' · '), colW);
    doc.text(listText, rx, ry + 5);
  });

  drawPageFooter(doc, W, H, 2);

  // =========================================================================
  // PÁGINAS 3+: CARDÁPIO COMPLETO (TODAS AS 9 CATEGORIAS)
  // =========================================================================
  let pageNum = 3;
  const startMenuPage = (isFirst: boolean) => {
    doc.addPage();
    drawCreamBackground(doc, W, H);
    let my = 18;
    doc.setFont('times', 'italic');
    doc.setFontSize(13.5);
    doc.setTextColor(...COLORS.wineLight);
    doc.text('Buon appetito', margin, my);
    my += 7;
    doc.setFont('times', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(...COLORS.textDark);
    doc.text(isFirst ? 'Cardápio Completo' : 'Cardápio Completo (cont.)', margin, my);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.textMuted);
    doc.text('Pizzas: Média (4 fatias) / Grande (8 fatias)', W - margin, my, { align: 'right' });
    my += 3;
    doc.setDrawColor(...COLORS.wine);
    doc.setLineWidth(0.7);
    doc.line(margin, my, W - margin, my);
    return my + 7;
  };

  let my = startMenuPage(true);

  const ensureSpace = (needed: number) => {
    if (my + needed > H - 19) {
      drawPageFooter(doc, W, H, pageNum);
      pageNum++;
      my = startMenuPage(false);
    }
  };

  for (const cat of MENU_CATEGORIES) {
    const items = MENU_ITEMS.filter((i) => i.category === cat.id);
    if (items.length === 0) continue;

    ensureSpace(22);

    // Faixa vinho da categoria
    doc.setFillColor(...COLORS.wine);
    doc.roundedRect(margin, my, contentW, 9, 2, 2, 'F');
    doc.setFont('times', 'bold');
    doc.setFontSize(12.5);
    doc.setTextColor(...COLORS.goldSoft);
    doc.text(cat.label.toUpperCase(), margin + 4, my + 6.2);
    my += 12;

    let currentSubGroup: string | undefined;

    // Render em 2 colunas organizadas
    const cGap = 6;
    const cW = (contentW - cGap) / 2;

    let idx = 0;
    while (idx < items.length) {
      const item = items[idx];

      if (item.subGroup && item.subGroup !== currentSubGroup) {
        currentSubGroup = item.subGroup;
        ensureSpace(12);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.8);
        doc.setTextColor(...COLORS.wineLight);
        doc.text(currentSubGroup.toUpperCase(), margin + 1, my + 2);
        my += 5.5;
      }

      const pair: typeof items = [item];
      if (
        idx + 1 < items.length &&
        items[idx + 1].subGroup === item.subGroup
      ) {
        pair.push(items[idx + 1]);
        idx += 2;
      } else {
        idx += 1;
      }

      // Calcula altura da linha
      let rowH = 9;
      const measured = pair.map((it) => {
        const nameLines = doc.splitTextToSize(it.name, cW - 24);
        const descLines = it.description
          ? doc.splitTextToSize(it.description, cW - 24)
          : [];
        const h = nameLines.length * 4 + descLines.length * 3 + 3.8;
        if (h > rowH) rowH = h;
        return { it, nameLines, descLines };
      });

      ensureSpace(rowH + 2);

      measured.forEach(({ it, nameLines, descLines }, colIdx) => {
        const ix = margin + colIdx * (cW + cGap);
        const hasSizes =
          typeof it.priceMedia === 'number' && typeof it.priceGrande === 'number';

        doc.setFont('times', 'bold');
        doc.setFontSize(9.5);
        doc.setTextColor(...COLORS.textDark);
        doc.text(nameLines, ix + 1, my + 3.2);

        if (descLines.length > 0) {
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(6.9);
          doc.setTextColor(...COLORS.textMuted);
          doc.text(descLines, ix + 1, my + 3.2 + nameLines.length * 3.8);
        }

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.8);
        doc.setTextColor(...COLORS.wine);
        if (hasSizes) {
          doc.text(`M ${formatBRL(it.priceMedia!)}`, ix + cW - 1, my + 3.2, { align: 'right' });
          doc.setTextColor(...COLORS.wineLight);
          doc.text(`G ${formatBRL(it.priceGrande!)}`, ix + cW - 1, my + 6.9, { align: 'right' });
        } else {
          doc.text(formatBRL(it.price ?? 0), ix + cW - 1, my + 3.2, { align: 'right' });
        }

        doc.setDrawColor(...COLORS.creamDark);
        doc.setLineWidth(0.2);
        doc.line(ix + 1, my + rowH - 1.2, ix + cW - 1, my + rowH - 1.2);
      });

      my += rowH + 0.8;
    }

    my += 4;
  }

  // Bloco final de contato / Happy Hour
  ensureSpace(28);
  doc.setFillColor(...COLORS.charcoal);
  doc.roundedRect(margin, my + 2, contentW, 24, 3, 3, 'F');
  doc.setFont('times', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(...COLORS.gold);
  doc.text('BIBI - PIZZA · Esperamos por você!', margin + 6, my + 10);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.cream);
  doc.text(`${SITE_CONFIG.address.full} · ${SITE_CONFIG.hours}`, margin + 6, my + 16);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...COLORS.waGreen);
  doc.text(
    `WhatsApp: ${SITE_CONFIG.whatsappNumber}  ·  ${SITE_CONFIG.instagramHandle}`,
    margin + 6,
    my + 21.5
  );

  drawPageFooter(doc, W, H, pageNum);
  return doc;
}

export const PDF_FILENAME = 'BIBI-PIZZA-Cardapio.pdf';

export async function downloadBibiPdf(): Promise<void> {
  const doc = await buildBibiPdfDocument();
  doc.save(PDF_FILENAME);
}

export function canSharePdfFile(): boolean {
  if (typeof navigator === 'undefined' || !navigator.canShare) return false;
  try {
    const dummy = new File([''], PDF_FILENAME, { type: 'application/pdf' });
    return navigator.canShare({ files: [dummy] });
  } catch {
    return false;
  }
}

export async function shareBibiPdf(): Promise<boolean> {
  const doc = await buildBibiPdfDocument();
  const blob = doc.output('blob');
  const file = new File([blob], PDF_FILENAME, { type: 'application/pdf' });
  if (navigator.share && navigator.canShare?.({ files: [file] })) {
    await navigator.share({
      title: 'BIBI – PIZZA | Cardápio e Apresentação',
      text: 'Confira o cardápio completo e informações da BIBI – PIZZA em Florianópolis.',
      files: [file],
    });
    return true;
  }
  doc.save(PDF_FILENAME);
  return false;
}
