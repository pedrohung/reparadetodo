<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## ReparaDeTodo architecture

- Keep `src/lib/services.ts` as the single catalog source: the catalog, guided request and hero preselection must use its ids and labels so they cannot drift apart.
- `RepairRequestProvider` owns the global three-step request dialog; open it through `useRepairRequest` rather than adding local request forms.
- Real submissions go only to the private `repair_requests` table through the server function and owner notification. `/admin` is intentionally an isolated demo and must never expose those real submissions without authentication.
- Use the uploaded logo asset unchanged. The brand's navy and orange text colors are semantic tokens in `src/styles.css`; do not substitute the old wrench mark.
- Keep customer phone and WhatsApp actions as pending notices until the business supplies its real number; demo admin phone numbers must never become live contact links.
- Preserve the three-month guarantee wording and technician-identification copy as business requirements recorded in project memory.
