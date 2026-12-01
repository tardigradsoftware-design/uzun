import raw from '../../../videos/VID_001/alignment.json';
import { makeDosya } from '../../dosya/video';
import { BOARD, META } from './storyboard';

export default makeDosya(META, BOARD, raw);
