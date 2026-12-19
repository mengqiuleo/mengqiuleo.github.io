import { de, en } from './secret'

const { hash } = window.config

window.encrypt = en // en加密方法，de解密方法

export interface IssueLabel {
  name: string
}

export interface Issue {
  number: number
  title: string
  body: string | null
  html_url: string
  created_at: string
  /** 由 created_at 派生的 'YYYY-MM-DD'（本地时区，与旧站 date-fns 行为一致） */
  date: string
  labels: IssueLabel[]
}

/** '2024-06-28T12:59:21Z' → '2024-06-28'（本地时区） */
function formatDate(iso: string): string {
  const d = new Date(iso)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

class Github {
  apiBase = 'https://api.github.com'
  // token 混淆放在 index.html 的 window.config，de 还原（沿用旧站方案）
  token = [de(hash)]
  owner = 'mengqiuleo'
  repo = 'mengqiuleo.github.io'

  async request(method: string, url: string): Promise<Issue[]> {
    let href = `https://github.com/${this.owner}/${this.repo}/issues`

    try {
      const response = await fetch([this.apiBase, url].join(''), {
        method,
        headers: {
          'Content-Type': 'application/json;charset=UTF-8',
          Accept: 'application/vnd.github.v3+json',
          Authorization: `token ${this.token.join('')}`,
        },
      })
      return response.json()
    } catch (e) {
      console.log('调取issues接口出错', e)
      window.location.assign(href)
      return []
    }
  }

  async listIssues(): Promise<Issue[]> {
    // 暂时请求所有数据，不做分页处理（博客数量超过30时再处理）
    const originData = await this.request(
      'GET',
      `/repos/${this.owner}/${this.repo}/issues`
    )
    const res = Array.from(originData).map((item) => {
      const issue = item as Omit<Issue, 'date'>
      return { ...issue, date: formatDate(issue.created_at) }
    })

    return res
  }
}

export default new Github()
