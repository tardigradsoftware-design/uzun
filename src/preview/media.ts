/** önizleme sayfasında medya (ses/yazı tipi) sayfaya gömülü data: URI olarak gelir (sayfa güvenlik kuralı ayrı medya dosyasına izin vermiyor) */
import MEDIA from './media.generated.json';
const M = MEDIA as Record<string, string>;
export const __pstatic = (p: string) => { const k = p.replace(/^\/+/, ''); return M[k] ?? `./${k}`; };
