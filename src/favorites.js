/**
 * @FileName : favorites.js
 * @Description : 喜好清单数据 - 电影封面与汽车照片
 * @Author : LiangYuQiang
 * @Date : 2026-12-30
 */

/** 喜好清单缩略图（本地图片：电影封面 / 汽车照片） */
import shawshankCover from './assets/about/favorites/movie-shawshank.jpg'
import blackHawkDownCover from './assets/about/favorites/movie-black-hawk-down.jpg'
import flippedCover from './assets/about/favorites/movie-flipped.jpg'
import transformersCover from './assets/about/favorites/movie-transformers.jpg'
import yourNameCover from './assets/about/favorites/movie-your-name.png'
import interstellarCover from './assets/about/favorites/movie-interstellar.jpg'
import ct5Cover from './assets/about/favorites/car-ct5-sport.jpg'
import a5lCover from './assets/about/favorites/car-a5l-sportback.jpg'
import gt3Cover from './assets/about/favorites/car-911-gt3.jpg'
import p1GtrCover from './assets/about/favorites/car-p1-gtr.jpg'

/** 喜好清单：电影 / 汽车（variant 决定悬停缩略图的尺寸比例） */
export const favorites = [
  {
    title: 'Favorite movies',
    variant: 'movie',
    items: [
      { name: 'The Shawshank Redemption', image: shawshankCover },
      { name: 'Black Hawk Down', image: blackHawkDownCover },
      { name: 'Flipped', image: flippedCover },
      { name: 'Transformers', image: transformersCover },
      { name: '君の名は', image: yourNameCover },
      { name: 'Interstellar', image: interstellarCover },
    ],
  },
  {
    title: 'Favorite cars',
    variant: 'car',
    items: [
      { name: 'Cadillac CT5 Sport', image: ct5Cover },
      { name: 'Audi A5L Sportback', image: a5lCover },
      { name: 'Porsche 911 GT3', image: gt3Cover },
      { name: 'McLaren P1 GTR', image: p1GtrCover },
    ],
  },
]
