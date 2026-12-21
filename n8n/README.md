# n8n workflow

Put the exported workflow here as `qau-atlas-workflow.json`.

How to export it:

1. Open the workflow in n8n.
2. Open the three-dot menu at the top right and choose **Download**.
3. Open the downloaded file and check it holds no API keys or passwords typed directly into a node. Credentials saved in n8n's own credential store are not included in the export, only their names.
4. Add the file to this folder.

To use it in another n8n account: **Import from File**, then reconnect the credentials each node needs.
