# v3 — editable Remotion project (split ZIP)
GitHub limits single files to 100 MB, so the 298 MB ZIP is stored as 4 parts.

macOS:
```bash
cd v3
cat AI_Automation_Comedy_Reel_Remotion.zip.part* > AI_Automation_Comedy_Reel_Remotion.zip
shasum -a 256 AI_Automation_Comedy_Reel_Remotion.zip   # must equal the value below
unzip AI_Automation_Comedy_Reel_Remotion.zip && cd AI_Automation_Comedy_Reel_Remotion
npm ci && npm run studio
```
SHA-256 of the joined ZIP: `e7dd9a2f9075f01ddc9365e206eabf6f172a975a9a209548ac83c83cf99975e7` (297,871,149 bytes)
See the README inside the ZIP for render, verify and troubleshooting.
