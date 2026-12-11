import Link from "next/link";

export interface AppPrivacyInfo {
  /** App name as shown on the App Store, e.g. "KANSAI GO" */
  name: string;
  /** Region the app covers, in English and Japanese */
  regionEn: string;
  regionJa: string;
}

const EFFECTIVE_DATE_EN = "December 11, 2026";
const EFFECTIVE_DATE_JA = "2026年12月11日";
const CONTACT_EMAIL = "info@journeymate.jp";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-bold text-navy">{title}</h2>
      <div className="mt-3 space-y-3 text-[15px] leading-7 text-foreground/90">{children}</div>
    </section>
  );
}

function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-disc space-y-2 pl-6">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

function English({ app }: { app: AppPrivacyInfo }) {
  return (
    <article lang="en">
      <h1 className="text-2xl font-bold text-navy md:text-3xl">{app.name} Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted">Effective date: {EFFECTIVE_DATE_EN}</p>
      <p className="mt-6 text-[15px] leading-7">
        This Privacy Policy explains how Journeymate Inc. (&quot;we&quot;, &quot;us&quot;) handles
        information in the {app.name} mobile app (the &quot;App&quot;), a travel guide for{" "}
        {app.regionEn}. We designed the App so that it works without collecting personal data.
      </p>

      <Section title="1. Information we do not collect">
        <p>
          The App does not require an account. We do not ask for your name, email address, phone
          number or payment details, and we do not collect personal data that identifies you.
        </p>
      </Section>

      <Section title="2. Location">
        <p>
          If you allow location access, the App uses your device&apos;s location to show where you
          are on the map, nearby places and walking routes. Your location is processed on your
          device and is not sent to or stored on our servers. You can turn location access off at
          any time in your device settings; the App still works without it.
        </p>
      </Section>

      <Section title="3. AI travel chat">
        <p>
          When you use the AI chat, the messages you type are sent through our server to an AI
          service provider (Groq, Inc.) so that a reply can be generated. Our server passes the
          messages on and does not store them. Please do not enter personal information (such as
          your name, address or passport number) in the chat. Chat history is kept only on your
          device and you can delete it in the App.
        </p>
      </Section>

      <Section title="4. Information stored on your device">
        <p>
          Your favorites, trip plans, chat history and app settings (such as language) are saved
          only on your device. They are not sent to us, and they are removed when you delete the
          App.
        </p>
      </Section>

      <Section title="5. Third-party services">
        <p>To provide its features, the App uses or links to the following services:</p>
        <List
          items={[
            "Supabase: hosts the server that relays chat messages and restaurant searches. It does not receive your location.",
            "Groq: generates AI chat replies from the messages you send.",
            "HotPepper Gourmet (Recruit Co., Ltd.): restaurant information shown in the App.",
            "Apple Maps and Google Maps: maps and directions. Opening directions takes you to the map app or website.",
            "Restaurant reservation services such as AutoReserve: when you tap a Reserve button, the reservation page opens in your browser.",
          ]}
        />
        <p>
          Information you enter on these external services is handled under their own privacy
          policies.
        </p>
      </Section>

      <Section title="6. Analytics, advertising and tracking">
        <p>
          The App does not contain analytics tools or advertising, and it does not track you across
          other companies&apos; apps or websites.
        </p>
      </Section>

      <Section title="7. Children">
        <p>
          The App is not directed at children under 13, and we do not knowingly collect personal
          information from children.
        </p>
      </Section>

      <Section title="8. Changes to this policy">
        <p>
          We may update this Privacy Policy, for example if we add new features. When we do, we will
          post the new version on this page and update the effective date above.
        </p>
      </Section>

      <Section title="9. Contact">
        <p>
          Journeymate Inc.
          <br />
          Email:{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-indigo underline">
            {CONTACT_EMAIL}
          </a>
        </p>
      </Section>
    </article>
  );
}

function Japanese({ app }: { app: AppPrivacyInfo }) {
  return (
    <article lang="ja">
      <h1 className="text-2xl font-bold text-navy md:text-3xl">{app.name} プライバシーポリシー</h1>
      <p className="mt-2 text-sm text-muted">制定日：{EFFECTIVE_DATE_JA}</p>
      <p className="mt-6 text-[15px] leading-7">
        株式会社Journeymate（以下「当社」）は、{app.regionJa}の旅行ガイドアプリ「{app.name}
        」（以下「本アプリ」）における情報の取り扱いについて、以下のとおり定めます。本アプリは、個人データを収集せずに使えるように設計しています。
      </p>

      <Section title="1. 収集しない情報">
        <p>
          本アプリはアカウント登録が不要です。氏名、メールアドレス、電話番号、支払い情報などの入力は求めず、利用者個人を特定できる情報は収集しません。
        </p>
      </Section>

      <Section title="2. 位置情報">
        <p>
          位置情報の利用を許可した場合、本アプリは現在地を地図に表示し、周辺のスポットや徒歩ルートを案内するために端末の位置情報を使います。位置情報は端末内で処理し、当社のサーバーへの送信や保存は行いません。位置情報の利用は端末の設定からいつでもオフにでき、オフにしても本アプリは利用できます。
        </p>
      </Section>

      <Section title="3. AIチャット">
        <p>
          AIチャットを利用すると、入力したメッセージは返答を作成するために、当社のサーバーを経由してAIサービス提供者（Groq,
          Inc.）に送信されます。当社のサーバーはメッセージを中継するだけで、保存はしません。チャットには氏名、住所、パスポート番号などの個人情報を入力しないでください。チャットの履歴は端末内にのみ保存され、アプリ内で削除できます。
        </p>
      </Section>

      <Section title="4. 端末内に保存される情報">
        <p>
          お気に入り、旅程、チャット履歴、言語などの設定は、端末内にのみ保存されます。当社に送信されることはなく、本アプリを削除すると消去されます。
        </p>
      </Section>

      <Section title="5. 外部サービス">
        <p>本アプリは、機能の提供のために以下のサービスを利用、またはリンクしています。</p>
        <List
          items={[
            "Supabase：チャットのメッセージと飲食店検索を中継するサーバーの運用に利用しています。位置情報は送信しません。",
            "Groq：送信されたメッセージをもとにAIチャットの返答を作成します。",
            "ホットペッパーグルメ（株式会社リクルート）：本アプリに表示する飲食店情報に利用しています。",
            "Appleマップ・Googleマップ：地図と経路案内に利用しています。経路案内を開くと、地図アプリまたはWebサイトに移動します。",
            "AutoReserveなどの飲食店予約サービス：「予約する」ボタンを押すと、ブラウザで予約ページが開きます。",
          ]}
        />
        <p>これらの外部サービスで入力した情報は、各サービスのプライバシーポリシーに従って取り扱われます。</p>
      </Section>

      <Section title="6. 分析・広告・トラッキング">
        <p>
          本アプリには分析ツールや広告は含まれておらず、他社のアプリやWebサイトをまたいだトラッキングも行いません。
        </p>
      </Section>

      <Section title="7. お子さまの情報">
        <p>本アプリは13歳未満のお子さまを対象としておらず、お子さまの個人情報を意図的に収集することはありません。</p>
      </Section>

      <Section title="8. 本ポリシーの変更">
        <p>
          新しい機能の追加などにより、本ポリシーを変更することがあります。変更した場合は、このページに新しい内容を掲載し、上記の日付を更新します。
        </p>
      </Section>

      <Section title="9. お問い合わせ">
        <p>
          株式会社Journeymate
          <br />
          メール：
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-indigo underline">
            {CONTACT_EMAIL}
          </a>
        </p>
      </Section>
    </article>
  );
}

export default function PrivacyPolicy({ app }: { app: AppPrivacyInfo }) {
  return (
    <>
      <header className="border-b border-border bg-background">
        <div className="container-page flex h-16 items-center justify-between">
          <Link href="/" className="font-serif text-xl font-medium tracking-tight text-navy">
            Journeymate
          </Link>
          <nav className="flex gap-4 text-sm">
            <a href="#en" className="text-muted hover:text-navy">
              English
            </a>
            <a href="#ja" className="text-muted hover:text-navy">
              日本語
            </a>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <div className="container-page py-12 md:py-16">
          <div className="mx-auto max-w-3xl">
          <div id="en">
            <English app={app} />
          </div>
          <hr className="my-16 border-border" />
          <div id="ja">
            <Japanese app={app} />
          </div>
          </div>
        </div>
      </main>
      <footer className="mt-auto bg-navy-deep text-white/60">
        <div className="container-page py-8 text-xs">© 2026 Journeymate, Inc.</div>
      </footer>
    </>
  );
}
