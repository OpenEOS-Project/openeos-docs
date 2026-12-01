import React, {type ReactNode} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {translate} from '@docusaurus/Translate';
import Admonition from '@theme/Admonition';

/**
 * Hinweis „Bald verfügbar“ für die automatische Kassenmeldung ans Finanzamt
 * (Mitteilung nach § 146a Abs. 4 AO über ELSTER).
 *
 * Erscheint nur, wenn customFields.kassenmeldungComingSoon gesetzt ist
 * (KASSENMELDUNG_COMING_SOON, sonst TSE_COMING_SOON — siehe
 * docusaurus.config.ts). Ohne die Variablen rendert die Komponente nichts.
 */
export default function KassenmeldungComingSoon(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  if (siteConfig.customFields?.kassenmeldungComingSoon !== true) {
    return null;
  }
  return (
    <Admonition
      type="info"
      title={translate({
        id: 'kassenmeldungComingSoon.title',
        message: 'Bald verfügbar',
        description: 'Title of the automatic tax office notification "coming soon" note',
      })}>
      <p>
        {translate({
          id: 'kassenmeldungComingSoon.text',
          message:
            'Die automatische Meldung über ELSTER kommt in Kürze, zusammen mit der Cloud-TSE. Bis dahin trägst du die Angaben selbst in Mein ELSTER ein – die Seite „Angaben für die Finanzamt-Meldung (ELSTER)“ hat alle Werte zum Kopieren (siehe unten).',
          description: 'Body of the automatic tax office notification "coming soon" note',
        })}
      </p>
    </Admonition>
  );
}
