import { Page } from '../components/Page';
import { usePageTitle } from '../hooks/usePageTitle';

export function LegalPage() {
  usePageTitle('Legal');

  return (
    <Page>
      <article>
        <h1 className="heading-2">Personal Use License</h1>
        <div className="normal-text mt-6 space-y-5">
          <p>Copyright © 2026 Vladimir Kirill Bickov. All rights reserved.</p>
          <p>Permission is granted to access, read, download, print, annotate and reproduce this material solely for personal, noncommercial study. Sharing links to the original material is permitted.</p>
          <p>Redistribution, republication, commercial exploitation, distribution of modified versions, and any other use not expressly permitted by this license, whether in whole or in part, require prior written permission from the copyright holder.</p>
          <p>All rights not expressly granted are reserved. Nothing in this license restricts rights granted under applicable law.</p>
        </div>
      </article>
    </Page>
  );
}
