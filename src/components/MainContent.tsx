import React, { useState, useEffect } from 'react';
import styles from './MainContent.module.css';

// 定义一篇文章的数据结构，就像定义一个“文章对象”的模板
// TypeScript 的特性，帮助我们规范数据格式
interface Article {
  id: number;
  title: string;
  date: string;
  author: string;
  contentSections: {
    title: string;
    text: string;
    code?: string; // 可选的代码块内容
  }[];
  tags: string[];
}

  const MainContent: React.FC = () => {
    // 2. 使用 useState 定义一个状态变量 articles 和它的修改函数 setArticles
    // 初始状态是一个空数组，表示还没有文章数据
    const [articles, setArticles] = useState<Article[]>([]);
    // 为了更好的用户体验，我们可以增加一个 loading 状态
    const [isLoading, setIsLoading] = useState<boolean>(true);
  
    // 3. 使用 useEffect 来处理“副作用”，比如数据获取
    // 空数组 [] 作为第二个参数，意味着这个 effect 只在组件“挂载”后执行一次
    useEffect(() => {
      // 模拟一个从服务器获取数据的异步操作
      console.log("组件已挂载，开始获取文章数据...");
  
      // 模拟一个网络请求，2秒后返回数据
      const fetchData = async () => {
        // 这里通常是一个 fetch 或 axios 调用，我们直接用 setTimeout 模拟
        await new Promise(resolve => setTimeout(resolve, 2000));
  
        // 模拟从服务器返回的数据
      const mockArticles: Article[] = [
  {
    id: 1,
    title: "理解 范小勇 大哥之道",
    date: "2026-04-12",
    author: "范小勇",
    contentSections: [
      { 
        title: "我买东西从来不用花钱？", 
        text: "大哥气场，是指有权在村口小卖部赊账、并让弟弟跑腿买辣条的压迫感。创建大哥气场的常见方式是：走路永远背着手，说话自带三分不耐烦。" 
      },
      { 
        title: "大哥的实际应用场景", 
        text: "大哥气场常用于：抢弟弟的零食、替弟弟背锅、村口社交地位压制。例如，大哥的经典操作：用一句“你等着”，就能让整条街的小孩不敢说话。",
        code: `function 大哥气场() {
  let 辣条 = 0;
  return function 抢弟弟辣条() {
    辣条++;
    console.log("这包辣条，哥替你吃了");
    return 辣条;
  }
}` 
      }
    ],
    tags: ["大哥学", "气场压制"]
  },
  {
    id: 2,
    title: "范小勤：小卖部传奇之路",
    date: "2030-08-15",
    author: "范小勤",
    contentSections: [
      { 
        title: "我靠，我要开挖掘机", 
        text: "小卖部生存法则，是二维的赊账博弈系统，可同时处理“没钱”和“想吃辣条”的双重难题。通过将老板定义为“网格”，可以轻松地把赊账记录放到任何你想赖掉的位置。" 
      }
    ],
    tags: ["小卖部", "赊账大师"]
  },
  {
    id: 3,
    title: "啤酒战神范家发",
    date: "2030-08-15",
    author: "范家发",
    contentSections: [
      { 
        title: "一步一个脚印", 
        text: "农村带货天花板，是一边拿着喷雾一边说“我买这个从来不花钱”的顶级带货话术。通过将观众定义为“韭菜”，可以轻松地把三无产品卖到任何你想忽悠的人手里。" 
      }
    ],
    tags: ["带货鬼才", "话术大师"]
  }
];
  
        setArticles(mockArticles); // 用获取到的数据更新状态
        setIsLoading(false);       // 数据加载完成，关闭 loading 状态
        console.log("文章数据获取完成！");
      };
  
      fetchData();
  
      // 这里可以有一个 return 函数，用于“清理”操作，比如取消请求。
      // 在这个模拟场景中，我们没有实际发请求，所以不需要清理。
      // return () => {
      //   console.log("组件即将卸载，清理操作...");
      // };
    }, []); // 空依赖数组，等同于 componentDidMount
  
    // 4. 根据 isLoading 状态显示不同的内容
    if (isLoading) {
      return <main className={styles.main}><p>加载文章中...</p></main>;
    }



  return (
    <main className={styles.main}>
      {/* 使用 map 函数遍历 articles 数组，为每篇文章生成一个 <article> 组件 */}
      {articles.map((article) => (
        <article key={article.id} className={styles.article}>
          <header className={styles.articleHeader}>
            {/* 通过 {} 将JavaScript变量插入到JSX中 */}
            <h2>{article.title}</h2>
            <p>发布于 <time dateTime={article.date}>{article.date}</time> by {article.author}</p>
          </header>

          {/* 同样使用 map 来遍历内容章节 */}
          {article.contentSections.map((section, index) => (
            <section key={index} className={styles.section}>
              <h3>{section.title}</h3>
              <p>{section.text}</p>
              {section.code && ( // 条件渲染：如果存在 code 属性，则显示代码块
                <pre className={styles.codeBlock}>
                  {section.code}
                </pre>
              )}
            </section>
          ))}

          <footer className={styles.articleFooter}>
            <p>
              标签:{' '}
              {article.tags.map((tag, tagIndex) => (
                // 为每个标签生成一个链接，用条件判断是否添加逗号
                <span key={tagIndex}>
                  <a href="#">{tag}</a>
                  {tagIndex < article.tags.length - 1 && ', '}
                </span>
              ))}
            </p>
          </footer>
        </article>
      ))}

      {/* 营销高亮 CTA 区域保持不变 */}
      <div className={styles.highlightCta}>
        <p><mark className={styles.mark}>🔥 热门教程：</mark> 想要掌握更多前端技巧？<a href="#">点击这里订阅我的 newsletter</a>，每周推送干货！</p>
      </div>
    </main>
  );
};

export default MainContent;