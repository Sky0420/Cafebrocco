import { useEffect, useState } from 'react'
import './App.css'

type StockQuote = {
  symbol: string
  name: string
  current: number
  change: number
  changePercent: number
}

const stocks = [
  { symbol: 'AAPL', name: 'Apple' },
  { symbol: 'MSFT', name: 'Microsoft' },
]

function parseQuote(payload: unknown, stock: (typeof stocks)[number]): StockQuote {
  if (
    typeof payload !== 'object' ||
    payload === null ||
    !('c' in payload) ||
    !('d' in payload) ||
    !('dp' in payload) ||
    typeof payload.c !== 'number' ||
    typeof payload.d !== 'number' ||
    typeof payload.dp !== 'number' ||
    !Number.isFinite(payload.c) ||
    !Number.isFinite(payload.d) ||
    !Number.isFinite(payload.dp) ||
    payload.c <= 0
  ) {
    throw new Error(`${stock.name} 시세 데이터가 올바르지 않습니다.`)
  }

  return {
    ...stock,
    current: payload.c,
    change: payload.d,
    changePercent: payload.dp,
  }
}

const signatureMenu = [
  {
    number: '01',
    name: '로즈마리 크림 라테',
    englishName: 'Rosemary Cream Latte',
    description: '은은한 허브 향과 벨벳처럼 부드러운 크림의 조화',
    price: '₩7,500',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85',
    imageAlt: '크림이 올라간 아이스 라테',
  },
  {
    number: '02',
    name: '바로크 티라미수',
    englishName: 'Baroque Tiramisu',
    description: '에스프레소에 촉촉이 적신 정통 마스카르포네',
    price: '₩8,000',
    image:
      'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=85',
    imageAlt: '코코아 파우더를 뿌린 티라미수',
  },
  {
    number: '03',
    name: '골든 허니 마들렌',
    englishName: 'Golden Honey Madeleine',
    description: '프랑스산 버터와 아카시아 꿀로 구워낸 작은 쉼표',
    price: '₩4,500',
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85',
    imageAlt: '갓 구운 프렌치 페이스트리',
  },
  {
    number: '04',
    name: '다크 로즈 모카',
    englishName: 'Dark Rose Mocha',
    description: '깊은 다크 초콜릿에 장미의 향을 한 방울',
    price: '₩7,800',
    image:
      'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85',
    imageAlt: '따뜻한 커피 한 잔',
  },
]

function App() {
  const [quotes, setQuotes] = useState<StockQuote[]>([])
  const [quotesLoading, setQuotesLoading] = useState(true)
  const [quotesError, setQuotesError] = useState<string | null>(null)
  const [quotesUpdatedAt, setQuotesUpdatedAt] = useState<string | null>(null)
  const [refreshCount, setRefreshCount] = useState(0)

  useEffect(() => {
    const apiKey = import.meta.env.VITE_FINNHUB_API_KEY
    const controller = new AbortController()
    let active = true

    async function loadQuotes() {
      setQuotesLoading(true)
      setQuotesError(null)

      if (!apiKey) {
        setQuotesError('VITE_FINNHUB_API_KEY 환경 변수를 설정해 주세요.')
        setQuotesLoading(false)
        return
      }

      try {
        const results = await Promise.all(
          stocks.map(async (stock) => {
            const url = new URL('https://finnhub.io/api/v1/quote')
            url.searchParams.set('symbol', stock.symbol)
            url.searchParams.set('token', apiKey)

            const response = await fetch(url, { signal: controller.signal })
            if (!response.ok) {
              throw new Error(`Finnhub 응답 오류 (HTTP ${response.status})`)
            }

            return parseQuote(await response.json(), stock)
          }),
        )

        if (active) {
          setQuotes(results)
          setQuotesUpdatedAt(
            new Date().toLocaleTimeString('ko-KR', {
              hour: '2-digit',
              minute: '2-digit',
            }),
          )
        }
      } catch (error) {
        if (active && !controller.signal.aborted) {
          setQuotesError(
            error instanceof Error
              ? `${error.message} 시세를 불러오지 못했습니다.`
              : '시세를 불러오지 못했습니다.',
          )
        }
      } finally {
        if (active) setQuotesLoading(false)
      }
    }

    void loadQuotes()
    return () => {
      active = false
      controller.abort()
    }
  }, [refreshCount])

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Café Barocco 홈">
          <span className="wordmark-emblem" aria-hidden="true">
            C
          </span>
          <span className="wordmark-text">
            <span className="wordmark-name">Café Barocco</span>
            <span className="wordmark-caption">EST. MMXXIV · SEOUL</span>
          </span>
        </a>

        <nav className="main-nav" aria-label="주요 메뉴">
          <a href="#story">우리의 이야기</a>
          <a href="#menu">시그니처 메뉴</a>
          <a href="#visit">찾아오시는 길</a>
        </nav>

        <a className="header-reservation" href="#visit">
          방문 안내 <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy" id="story">
          <p className="eyebrow"><span /> A LITTLE PLEASURE, A GRAND MOMENT</p>
          <h1>
            시간이 천천히
            <br />
            흐르는 곳,
            <br />
            <em>Café Barocco</em>
          </h1>
          <p className="hero-description">
            오래된 유럽의 살롱처럼, 한 잔의 커피와 달콤한 순간을
            <br className="desktop-break" /> 정성스럽게 차려드립니다.
          </p>
          <a className="gold-button" href="#menu">
            시그니처 메뉴 보기 <span aria-hidden="true">→</span>
          </a>

          <div className="hero-note">
            <span className="note-rule" />
            <span>매일, 당신을 위한 작은 의식</span>
          </div>
        </div>

        <div className="hero-art" aria-label="따뜻한 햇살이 비치는 카페">
          <div className="hero-photo" />
          <div className="photo-frame" aria-hidden="true" />
          <div className="hero-stamp" aria-hidden="true">
            <span>EST.</span>
            <strong>24</strong>
            <span>SEOUL</span>
          </div>
          <p className="photo-caption">THE ART OF SLOW LIVING</p>
        </div>
        <div className="hero-bottom" aria-hidden="true">
          <span>01</span>
          <span className="bottom-line" />
          <span>03</span>
          <span className="scroll-label">SCROLL TO DISCOVER</span>
        </div>
        <span className="hero-ornament" aria-hidden="true">✳</span>
      </section>

      <section className="menu-section" id="menu">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> FROM OUR SALON</p>
            <h2>바로크의 <em>시그니처</em></h2>
          </div>
          <p className="section-intro">
            좋은 재료와 느긋한 마음으로 완성한
            <br />
            카페 바로코만의 특별한 한 접시.
          </p>
        </div>

        <div className="menu-grid">
          {signatureMenu.map((item) => (
            <article className="menu-card" key={item.number}>
              <div className="menu-image-wrap">
                <img src={item.image} alt={item.imageAlt} />
                <span className="menu-number">{item.number}</span>
              </div>
              <div className="menu-card-heading">
                <div>
                  <p className="menu-english">{item.englishName}</p>
                  <h3>{item.name}</h3>
                </div>
                <span className="menu-price">{item.price}</span>
              </div>
              <p className="menu-description">{item.description}</p>
            </article>
          ))}
        </div>
        <p className="menu-footnote">
          <span aria-hidden="true">✦</span> 계절과 재료 수급에 따라 메뉴가 변경될 수 있습니다.
        </p>

        <section className="market-watch" aria-labelledby="market-heading">
          <div className="market-heading">
            <div>
              <p className="eyebrow"><span /> MARKET WATCH</p>
              <h2 id="market-heading">오늘의 <em>미국 주식</em></h2>
            </div>
            <button
              className="market-refresh"
              type="button"
              onClick={() => setRefreshCount((count) => count + 1)}
              disabled={quotesLoading}
            >
              <span aria-hidden="true">↻</span> 새로고침
            </button>
          </div>

          {quotesLoading && quotes.length === 0 && (
            <p className="market-message" role="status">주가를 불러오는 중입니다…</p>
          )}
          {quotesError && <p className="market-error" role="alert">{quotesError}</p>}

          {quotes.length > 0 && (
            <>
              <div className="stock-grid">
                {quotes.map((quote) => (
                  <article className="stock-card" key={quote.symbol}>
                    <div className="stock-company">
                      <span className="stock-symbol">{quote.symbol}</span>
                      <span>{quote.name}</span>
                    </div>
                    <div className="stock-values">
                      <strong>${quote.current.toFixed(2)}</strong>
                      <span className={quote.change >= 0 ? 'stock-change is-up' : 'stock-change is-down'}>
                        {quote.change >= 0 ? '+' : ''}
                        {quote.change.toFixed(2)} ({quote.changePercent >= 0 ? '+' : ''}
                        {quote.changePercent.toFixed(2)}%)
                      </span>
                    </div>
                  </article>
                ))}
              </div>
              <p className="market-updated">
                Finnhub · 마지막 업데이트 {quotesUpdatedAt} · 시세가 지연될 수 있습니다.
              </p>
            </>
          )}
        </section>
      </section>

      <footer className="site-footer" id="visit">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-flourish" aria-hidden="true">✳</span>
            <h2>Café <em>Barocco</em></h2>
            <p>아름다운 순간은 천천히 머뭅니다.</p>
          </div>
          <div className="footer-details">
            <div>
              <p className="footer-label">VISIT US</p>
              <p>서울 종로구 익선동길 18</p>
              <p>화–일 11:00–21:00 · 월요일 휴무</p>
            </div>
            <div>
              <p className="footer-label">SAY HELLO</p>
              <a href="tel:+8225550198">02.555.0198</a>
              <a href="mailto:bonjour@cafebarocco.kr">bonjour@cafebarocco.kr</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2024 CAFÉ BAROCCO. ALL RIGHTS RESERVED.</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  )
}

export default App
