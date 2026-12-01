import raw from '../../../videos/VID_017/alignment.json';
import { makeTempo } from '../../tempo/engine';
import { META, SHOTS } from './storyboard';

export default makeTempo(META, SHOTS, raw);
