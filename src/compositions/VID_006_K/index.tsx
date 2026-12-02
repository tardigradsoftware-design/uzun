import raw from '../../../videos/VID_006_K/alignment.json';
import { makeShort } from '../../tempo/engine';
import { META, SHOTS } from './storyboard';
export default makeShort(META, SHOTS, raw);
