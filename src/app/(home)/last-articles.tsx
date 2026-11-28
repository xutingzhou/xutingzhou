import { Card } from '@/components/Card'
import { type ArticleWithSlug, getArticleHref } from '@/lib/articles'
import { getAllArticles } from '@/lib/articles.server'
import { formatDate } from '@/lib/formatDate'

export default function LastArticles() {
  const articles = getAllArticles().slice(0, 4)

  return (
    <>
      {articles.map((article) => (
        <Article key={article.slug} article={article} />
      ))}
    </>
  )
}

function Article({ article }: { article: ArticleWithSlug }) {
  return (
    <Card as="article">
      <Card.Title href={getArticleHref(article.slug)}>
        {article.title}
      </Card.Title>
      <Card.Eyebrow as="time" dateTime={article.date} decorate>
        {formatDate(article.date)}
      </Card.Eyebrow>
      <Card.Description>{article.description}</Card.Description>
      <Card.Cta>Read</Card.Cta>
    </Card>
  )
}
