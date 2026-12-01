import raw from '../../../videos/VID_008/alignment.json';
import { makeTempo } from '../../tempo/engine';
import { META, SHOTS } from './storyboard';

export default makeTempo(META, SHOTS, raw);
