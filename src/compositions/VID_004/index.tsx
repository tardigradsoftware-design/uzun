import raw from '../../../videos/VID_004/alignment.json';
import { makeTempo } from '../../tempo/engine';
import { META, SHOTS } from './storyboard';

export default makeTempo(META, SHOTS, raw);
