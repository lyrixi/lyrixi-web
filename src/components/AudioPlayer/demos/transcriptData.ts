import type { TranscriptItem } from 'lyrixi-web'

const transcriptData: TranscriptItem[] = [
  {
    id: 1,
    name: '张伟',
    startTime: 0,
    endTime: 8572,
    content: '各位早上好，我们开始今天的站会。'
  },
  {
    id: 2,
    name: '李娜',
    startTime: 8572,
    endTime: 17144,
    content: '好的，我先同步一下昨天的进度。'
  },
  {
    id: 3,
    name: '张伟',
    startTime: 17144,
    endTime: 25716,
    content: '客户端这边音频播放器已经能正常播放了。'
  },
  {
    id: 4,
    name: '李娜',
    startTime: 25716,
    endTime: 34288,
    content: '后端接口也联调完了，就等测试验收。'
  },
  {
    id: 5,
    name: '王磊',
    startTime: 34288,
    endTime: 42860,
    content: '测试那边有什么阻塞吗？'
  },
  {
    id: 6,
    name: '王磊',
    startTime: 42860,
    endTime: 51432,
    content: '目前没有，今天下午会跑一轮回归。'
  },
  {
    id: 7,
    name: '张伟',
    startTime: 51432,
    endTime: 60004,
    content: '那波形和文字切换的功能谁跟一下？'
  },
  {
    id: 8,
    name: '李娜',
    startTime: 60004,
    endTime: 68576,
    content: '我来跟，昨天已经看过 demo 了。'
  },
  {
    id: 9,
    name: '张伟',
    startTime: 68576,
    endTime: 77148,
    content: '滚动定位还有点小问题，我今天修。'
  },
  {
    id: 10,
    name: '王磊',
    startTime: 77148,
    endTime: 85720,
    content: '没问题，修完记得在群里说一声。'
  },
  {
    id: 11,
    name: '李娜',
    startTime: 85720,
    endTime: 94292,
    content: '对了，发布日期定了吗？'
  },
  {
    id: 12,
    name: '王磊',
    startTime: 94292,
    endTime: 102864,
    content: '产品说是这周五，但要看上线 checklist。'
  },
  {
    id: 13,
    name: '张伟',
    startTime: 102864,
    endTime: 111436,
    content: 'checklist 我今晚填一版发大家。'
  },
  {
    id: 14,
    name: '李娜',
    startTime: 111436,
    endTime: 120008,
    content: '国际化那几块文案都齐了吗？'
  },
  {
    id: 15,
    name: '张伟',
    startTime: 120008,
    endTime: 128580,
    content: '英文大部分好了，还有几个 key 要对一下。'
  },
  {
    id: 16,
    name: '李娜',
    startTime: 128580,
    endTime: 137151,
    content: '我把缺的那几条整理成表格发你。'
  },
  {
    id: 17,
    name: '张伟',
    startTime: 137151,
    endTime: 145722,
    content: '谢谢。另外无网场景要不要做降级？'
  },
  {
    id: 18,
    name: '王磊',
    startTime: 145722,
    endTime: 154293,
    content: '先做 Toast 提示吧，完整离线可以下个迭代。'
  },
  {
    id: 19,
    name: '李娜',
    startTime: 154293,
    endTime: 162864,
    content: '同意，别拖本周主线。'
  },
  {
    id: 20,
    name: '王磊',
    startTime: 162864,
    endTime: 171435,
    content: '性能呢？长音频会不会卡？'
  },
  {
    id: 21,
    name: '张伟',
    startTime: 171435,
    endTime: 180006,
    content: '五分钟以内试过，列表滚动挺顺的。'
  },
  {
    id: 22,
    name: '李娜',
    startTime: 180006,
    endTime: 188577,
    content: '超过十分钟还没压测，可以列入技术债。'
  },
  {
    id: 23,
    name: '王磊',
    startTime: 188577,
    endTime: 197148,
    content: '行，记在技术债文档里。'
  },
  {
    id: 24,
    name: '李娜',
    startTime: 197148,
    endTime: 205719,
    content: '设计稿里删除和重命名入口都还在吧？'
  },
  {
    id: 25,
    name: '张伟',
    startTime: 205719,
    endTime: 214290,
    content: '在的，和录音页交互对齐过了。'
  },
  {
    id: 26,
    name: '王磊',
    startTime: 214290,
    endTime: 222861,
    content: '那我就按现有稿走查 UI 了。'
  },
  {
    id: 27,
    name: '张伟',
    startTime: 222861,
    endTime: 231432,
    content: '走查发现问题直接提 issue，别攒着。'
  },
  {
    id: 28,
    name: '李娜',
    startTime: 231432,
    endTime: 240003,
    content: '午饭有人一起点外卖吗？'
  },
  {
    id: 29,
    name: '张伟',
    startTime: 240003,
    endTime: 248574,
    content: '哈哈可以，会后再说。'
  },
  {
    id: 30,
    name: '王磊',
    startTime: 248574,
    endTime: 257145,
    content: '先把手头任务讲完。'
  },
  {
    id: 31,
    name: '李娜',
    startTime: 257145,
    endTime: 265716,
    content: '我这边就这些，没有别的了。'
  },
  {
    id: 32,
    name: '张伟',
    startTime: 265716,
    endTime: 274287,
    content: '我也是，下午集中测播放器。'
  },
  {
    id: 33,
    name: '王磊',
    startTime: 274287,
    endTime: 282858,
    content: '那今天站会到这儿，大家加油。'
  },
  {
    id: 34,
    name: '李娜',
    startTime: 282858,
    endTime: 291429,
    content: '收到，散会。'
  },
  {
    id: 35,
    name: '张伟',
    startTime: 291429,
    endTime: 300000,
    content: '散会。'
  }
]

export default transcriptData
