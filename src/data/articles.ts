export interface Article {
    id: number;
    title: string;
    date: string;
    author: string;
    summary?: string;
    contentSections: { title: string; text: string; code?: string }[];
    tags: string[];
  }
  
const articlesData: Article[] = [
  {
    id: 1,
    title: "范小勇 —— 买东西从来不花钱！",
    date: "2030-08-10",
    author: "范小勇",
    summary: "全场消费由勇公子买单！我买东西，从来不花一分钱！",
    contentSections: [
      { 
        title: "勇氏消费法则", 
        text: "我买东西，从来不花钱！不管是辣条、冰棒还是玩具，往兜里一揣直接走，主打一个白嫖天花板，全村小卖部的噩梦！" 
      },
      { 
        title: "大哥的压迫感", 
        text: "走路带风，出手白嫖，全村最硬的男人，谁见了都得喊一声勇哥，主打一个不花一分钱，玩转整条街！",
        code: `function 勇哥买东西() {
  不花钱 = true;
  直接拿 = 真香;
  return "我买东西从来不花钱！";
}`
      }
    ],
    tags: ["白嫖之王", "不花钱", "勇哥"]
  },
  {
    id: 2,
    title: "范小勤 —— 我靠！开挖机！阿里巴巴！",
    date: "2030-08-15",
    author: "范小勤",
    summary: "我靠！开挖机！阿里巴巴！全场气氛搞起来！",
    contentSections: [
      { 
        title: "小勤名场面合集", 
        text: "我靠！开挖机！阿里巴巴！全场尖叫！音乐一响直接开摇，村口最嗨的仔，没有之一！" 
      },
      { 
        title: "魔性语录", 
        text: "不管干啥都得喊一句我靠！开挖机！阿里巴巴是信仰，摇就完事了，气氛必须到位！",
        code: `function 小勤开摇() {
  console.log("我靠！");
  console.log("开挖机！");
  console.log("阿里巴巴！");
  return "全场气氛直接拉满！";
}`
      }
    ],
    tags: ["我靠", "开挖机", "阿里巴巴"]
  },
  {
    id: 3,
    title: "范家发 —— 啤酒战神！蛇咬右腿砍左腿！",
    date: "2030-08-15",
    author: "范家发",
    summary: "啤酒战神，一步一个脚印，蛇咬右腿，直接砍左腿！",
    contentSections: [
      { 
        title: "啤酒战神传说", 
        text: "一顿啤酒半箱起，一步一个脚印，全村最稳的男人，啤酒不离手，气质必须有！" 
      },
      { 
        title: "名场面：被蛇咬了", 
        text: "那天被蛇咬了右腿，我想都没想，直接砍了左腿！主打一个出其不意，谁也别想拿捏我！",
        code: `function 老发操作() {
  蛇咬右腿();
  果断砍左腿();
  喝口啤酒压压惊;
  return "主打一个稳！";
}`
      }
    ],
    tags: ["啤酒战神", "一步一个脚印", "蛇咬砍腿"]
  }
];
  
  export function getArticles(): Article[] {
    return articlesData;
  }
  
  export function getArticleById(id: number): Article | undefined {
    return articlesData.find(article => article.id === id);
  }