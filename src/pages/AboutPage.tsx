import React from 'react';
import { Helmet } from 'react-helmet-async';
import styles from './Pages.module.css';

const AboutPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>关于我 | 范家三兄弟整活基地</title>
        <meta name="description" content="范家三兄弟官方整活账号，主打白嫖、开挖机、啤酒战神，一步一个脚印！" />
      </Helmet>
      <div className={styles.page}>
        <h1 className={styles.pageTitle}>关于我 · 范家三兄弟</h1>
        <div className={styles.aboutContent}>
          <p>👋 大家好，我们是范家三兄弟，全网最会整活的村头天团！</p>
          <p>大哥范小勇：小卖部白嫖天花板，人生格言「我买东西从来不花钱」，主打一个勇闯天涯不掏钱。</p>
          <p>二哥范小勤：村口气氛组组长，开口就是「我靠！开挖机！阿里巴巴！」，摇就完事了！</p>
          <p>老爸范家发：啤酒战神，一步一个脚印稳如老狗，被蛇咬了右腿，直接砍左腿的狠人！</p>
          <p>📩 联系我们：勇哥辣条小卖部、小勤摇起来基地、老发啤酒摊，线下接头暗号：我买东西从来不花钱！</p>
        </div>
      </div>
    </>
  );
};

export default AboutPage;