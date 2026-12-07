# Auvelab organic growth

## Current setup

The production Worker is connected to this repository's main branch through Cloudflare Builds. Changes to main trigger deployment. Review build billing before merging; do not enable paid services or upgrade plans without owner approval.

Cloudflare Web Analytics is already configured for automatic installation. Verify the beacon in production before relying on its counts. Do not add a second beacon. Page views do not measure quiz starts or completions.

Primary URLs:
- https://auvelab.com/
- https://auvelab.com/storyquest/
- https://auvelab.com/mythic-mirror
- https://auvelab.com/studio

## First two weeks

1. In the owner's Google Search Console account, verify the domain and submit https://auvelab.com/sitemap.xml. Inspect the homepage and both product URLs for indexing and exclusions. Verification metadata alone does not prove indexing.
2. Promote the products directly: StoryQuest for Japanese learners; The Mythic Mirror for mythology and quiz communities. Link to the relevant product rather than sending everyone to the studio homepage.
3. Create one short demo per product showing what visitors can do and what they get. Ask for specific feedback in relevant communities, following their posting rules. Publish manually; this plan does not authorize automatic posting.
4. Use separate campaign links per channel, for example https://auvelab.com/storyquest/?utm_source=xiaohongshu&utm_medium=social&utm_campaign=storyquest_launch and https://auvelab.com/mythic-mirror?lang=zh&utm_source=wechat&utm_medium=social&utm_campaign=mythic_mirror_launch. UTM parameters can support attribution only when the reporting tool captures them; do not assume Web Analytics reports custom campaign dimensions. Keep a simple manual campaign log.

## Weekly review

Record visits, referrers and product landing pages from Web Analytics, and impressions, clicks and indexing status from Search Console. Exclude your own testing where practical. Compare weekly periods rather than single days at low volumes. Ask a few visitors where they got stuck before redesigning. Do not promise ranking or traffic gains from metadata changes.

If visitors are scarce, improve distribution and search visibility. If people arrive but do not start, clarify the product promise. Measuring starts and completions requires a separately chosen event analytics solution; none is introduced here.

## Maintenance

Keep the sitemap aligned with public pages. The current language switch uses client-side translation, so this patch does not claim separate Chinese search indexing or add misleading hreflang tags. Native sharing shares result text and a link to start the quiz; it does not create a persistent public result page.
