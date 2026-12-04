---
source: manual
type: direction
author: Engagement lead (TQ IMA)
date: 2026-12-04
---

After the first install to IMA2, the four mock ERP tables have no access rules (see build/install-log.md). The fix is to add explicit ACL definitions for the mock ERP admin role in the Fluent code, on a build branch, then install again.

Save this action for later. Carry on with the next build steps meanwhile.
