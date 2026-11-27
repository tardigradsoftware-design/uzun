/** Scene type → component. Add new scene families here. */
import type React from 'react';
import type { SceneProps } from './common';
import { TitleScene } from './TitleScene';
import { StatementScene } from './StatementScene';
import { EditorialScene, DefinitionScene, QuoteScene } from './EditorialScenes';
import { StatScene, ChartScene } from './DataScenes';
import { ProcessScene, TimelineScene, ComparisonScene, ListScene, BeforeAfterScene } from './DiagramScenes';
import { MapScene } from './MapScene';
import { MetaphorScene } from './MetaphorScene';
import { QuestionScene, RevealScene } from './DramaScenes';
import { ThreeDScene } from './ThreeDScene';
import { ImageScene } from './ImageScene';
import { ConclusionScene } from './ConclusionScene';
import { ChapterScene, SummaryCardScene, EndScreenScene } from './StructureScenes';
import { WalkthroughScene, DocumentScene, DecisionScene, TableScene, WarningScene, CalculationScene, NotificationScene } from './LegalScenes';

export const SCENE_REGISTRY: Record<string, React.FC<SceneProps<any>>> = {
  title: TitleScene,
  statement: StatementScene,
  editorial: EditorialScene,
  definition: DefinitionScene,
  quote: QuoteScene,
  stat: StatScene,
  chart: ChartScene,
  process: ProcessScene,
  timeline: TimelineScene,
  comparison: ComparisonScene,
  list: ListScene,
  beforeAfter: BeforeAfterScene,
  map: MapScene,
  metaphor: MetaphorScene,
  question: QuestionScene,
  reveal: RevealScene,
  threeD: ThreeDScene,
  image: ImageScene,
  conclusion: ConclusionScene,
  chapter: ChapterScene,
  summaryCard: SummaryCardScene,
  endScreen: EndScreenScene,
  walkthrough: WalkthroughScene,
  document: DocumentScene,
  decision: DecisionScene,
  table: TableScene,
  warning: WarningScene,
  calculation: CalculationScene,
  notification: NotificationScene,
};
