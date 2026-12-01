import raw from '../../../videos/VID_030/alignment.json';
import { makeTempo } from '../../tempo/engine';
import { META, SHOTS } from './storyboard';
export default makeTempo(META, SHOTS, raw);
