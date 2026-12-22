# DevOps Ops Hub

A curated, public directory and **live status dashboard** of essential **Azure**, **Azure DevOps**, **GitHub**, **Cloud Status**, **Networking**, and **Terraform** links — organized with **what you can check on each site** so you can triage outages and daily DevOps tasks fast.

## 🌐 Live Dashboard

**Open Dashboard:** [https://devops-ops-hub.pages.dev/](https://devops-ops-hub.pages.dev/)  
**GitHub Pages Mirror:** [https://1-anand.github.io/devops-ops-hub/](https://1-anand.github.io/devops-ops-hub/)

- **Live Operational / Incident Badges** fetched directly from official Statuspage JSON APIs (`GitHub`, `Docker`, `HashiCorp`, `Cloudflare`, `Atlassian`, `npm`, `PyPI`).
- **One-click "Open Core Status ↗"** button (Azure DevOps, Azure, GitHub, Docker).
- **Search, Category Tabs, Copy URL, Auto OS Dark/Light Mode** — 100% static with zero cookies or tracking.

---

## 🚨 Quick Outage Triage Checklist

When a pipeline, deployment, or app suddenly breaks, check in this order:
1. **GitHub / Azure DevOps** — Is Git, Pipelines, Actions, or Artifacts degraded?
2. **Azure / AWS / GCP** — Is there a regional service incident?
3. **Container & Package Registries** — Is Docker Hub, npm, PyPI, or Terraform Registry down?
4. **DNS & TLS** — Are `privatelink` CNAMEs resolving and certificates valid?

---

## 1. Service Status & Outage Checks

| Service | Link | What You Can Check |
|---|---|---|
| **Azure DevOps Status** | [status.dev.azure.com](https://status.dev.azure.com/) | Live health for Pipelines, Repos, Boards, Artifacts, and Test Plans by geography |
| **Azure Status** | [azure.status.microsoft](https://azure.status.microsoft/en-us/status) | Global & regional Azure service incidents, outages, and advisories |
| **GitHub Status** | [githubstatus.com](https://www.githubstatus.com/) | Live status for Git operations, Actions, Pages, Pull Requests, API, and Packages |
| **Docker Status** | [status.docker.com](https://status.docker.com/) | Docker Hub pull/push, Registry, Build, and Authentication health |
| **HashiCorp Status** | [status.hashicorp.com](https://status.hashicorp.com/) | Terraform Registry (`registry.terraform.io`), HCP Terraform, and Vault availability |
| **Cloudflare Status** | [cloudflarestatus.com](https://www.cloudflarestatus.com/) | Global CDN, DNS, Workers, and Pages incidents |
| **Atlassian Status** | [status.atlassian.com](https://status.atlassian.com/) | Jira, Confluence, and Bitbucket service health |
| **GitLab Status** | [status.gitlab.com](https://status.gitlab.com/) | GitLab.com CI/CD runners, container registry, and API status |
| **npm Status** | [status.npmjs.org](https://status.npmjs.org/) | npm registry availability when Node.js/JS builds fail |
| **PyPI / Python Status** | [status.python.org](https://status.python.org/) | Python Package Index (PyPI) & python.org health when `pip install` fails |
| **AWS Health** | [health.aws.amazon.com](https://health.aws.amazon.com/health/status) | AWS regional service health dashboard |
| **Google Cloud Health** | [status.cloud.google.com](https://status.cloud.google.com/) | GCP regional & global service status |

---

## 2. Azure Speed, Pricing, Quotas & Standards

| Tool | Link | What You Can Check |
|---|---|---|
| **Azure Speed Test** | [azurespeed.com](https://www.azurespeed.com/) | Azure region latency, upload/download speed, IP ranges, region lists, and lookup helpers |
| **Azure Pricing Calculator** | [pricing/calculator](https://azure.microsoft.com/en-us/pricing/calculator/) | Estimate hourly/monthly costs across regions before running `terraform apply` |
| **Azure Quotas & Limits** | [service limits docs](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/azure-subscription-service-limits) | Subscription hard limits & quotas (App Service, VMs, OpenAI, Storage, Networking) |
| **Azure CAF Abbreviations** | [resource abbreviations](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/azure-best-practices/resource-abbreviations) | Standard naming prefixes (`rg`, `vnet`, `snet`, `st`, `kv`, `acr`, `cae`, `pep`, etc.) |
| **Azure Service Tags & IPs** | [Microsoft IP Ranges](https://www.microsoft.com/en-us/download/details.aspx?id=56519) | Official weekly JSON of Azure Service Tag IP ranges for NSGs and firewalls |
| **Terraform Registry** | [registry.terraform.io](https://registry.terraform.io/) | Provider docs (`azurerm`, `azuread`), argument references, and community modules |

---

## 3. Networking, DNS, Security & Daily DevOps Utilities

| Tool | Link | What You Can Check |
|---|---|---|
| **CIDR Calculator** | [cidr.xyz](https://cidr.xyz/) | Visual VNet & subnet CIDR splitting (super handy when planning Terraform subnets) |
| **DNS Checker** | [dnschecker.org](https://dnschecker.org/) | Global DNS propagation, `A`, `CNAME`, `TXT`, and `privatelink` resolution checks |
| **SSL Labs Server Test** | [ssllabs.com/ssltest](https://www.ssllabs.com/ssltest/) | Deep TLS/SSL certificate chain, expiry, cipher suite, and security grade audit |
| **MXToolbox** | [mxtoolbox.com](https://mxtoolbox.com/) | DNS records, SPF/DKIM/DMARC, blacklist, and network troubleshooting |
| **Crontab Guru** | [crontab.guru](https://crontab.guru/) | Verify cron schedule expressions for GitHub Actions and Azure Pipelines |
| **JWT.io Debugger** | [jwt.io](https://jwt.io/) | Decode & inspect JWT tokens *(replaces retired `jwt.ms`, which returns HTTP 403)* — avoid pasting prod secrets |
| **File Diff Viewer** | [1-anand.github.io/file-diff-viewer](https://1-anand.github.io/file-diff-viewer/) | Private, zero-network side-by-side/unified code diff & raw `git diff` patch viewer |

---

## 🗺️ Roadmap

- [x] **Phase 1:** Curated public link hub with clear usage descriptions (`README.md`)
- [x] **Phase 2:** Interactive **GitHub Pages Dashboard** (search, category filters, light/dark mode, and one-click "Open Core Status")
- [x] **Phase 3 (Partial):** Live status badges powered by official public Statuspage APIs *(no `<iframe>` embedding needed)*
- [ ] **Phase 4:** Optional scheduled GitHub Actions `status.json` check for non-CORS status pages (Azure / ADO / AWS / GCP)

---

## Contributing

Know a great status page or DevOps utility? Open a Pull Request adding it to the appropriate table with a concise description of what it checks!

## License

[MIT](LICENSE)
