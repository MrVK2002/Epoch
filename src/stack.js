/**
 * @FileName : stack.js
 * @Description : 技术栈数据 - 以 JSON 格式存储技术栈名称与对应官方图标
 * @Author : LiangYuQiang
 * @Date : 2026-12-30
 */

// 各技术栈官方图标（devicon / 官方站点矢量图）
import javaIcon from './assets/tech/java.svg'
import springIcon from './assets/tech/spring.svg'
import springbootIcon from './assets/tech/springboot.svg'
import scaIcon from './assets/tech/sca.svg'
import mavenIcon from './assets/tech/maven.svg'
import javascriptIcon from './assets/tech/javascript.svg'
import vueIcon from './assets/tech/vue.svg'
import mysqlIcon from './assets/tech/mysql.svg'
import redisIcon from './assets/tech/redis.svg'
import mongodbIcon from './assets/tech/mongodb.svg'
import dockerIcon from './assets/tech/docker.svg'
import nginxIcon from './assets/tech/nginx.svg'
import linuxIcon from './assets/tech/linux.svg'
import gitIcon from './assets/tech/git.svg'

/** 技术栈列表（JSON 格式数据，icon 字段引用上方导入的图标资源） */
export const stackItems = [
  { "name": "Java", "icon": javaIcon },
  { "name": "Spring", "icon": springIcon },
  { "name": "Spring Boot", "icon": springbootIcon },
  { "name": "Spring Cloud Alibaba", "icon": scaIcon },
  { "name": "Maven", "icon": mavenIcon },
  { "name": "JavaScript", "icon": javascriptIcon },
  { "name": "Vue", "icon": vueIcon },
  { "name": "MySQL", "icon": mysqlIcon },
  { "name": "Redis", "icon": redisIcon },
  { "name": "MongoDB", "icon": mongodbIcon },
  { "name": "Docker", "icon": dockerIcon },
  { "name": "Nginx", "icon": nginxIcon },
  { "name": "Linux", "icon": linuxIcon },
  { "name": "Git", "icon": gitIcon }
]
