new Vue({
    el: '#app',
    data: function () {
        return {
            resume: {
                base: {
                    name: "李达",
                    sex: "男",
                    birthday: "1992-03",
                    address: "北京",
                    phone: "15303184903",
                    mail: "leepandar@163.com",
                    jobState: "在职",
                    reportState: "月内到岗",
                    experience: "10年经验",
                    position: "全栈工程师",
                    salary: "面议"
                },
                advantage: {
                    content: `
                    ● 熟练掌握 SpringCloud、SpringBoot、Mybatis-Plus 能够快速构建项目
                    ● 熟悉 Nginx，OpenResty 等反向代理负载均衡服务器
                    ● 熟悉 Vue、JavaScript、BootStrap、ElementUI 等 Web 前端技术
                    ● 熟练掌握 Oracle、Mysql 数据库 SQL 语句、索引、锁、主从复制、读写分离
                    ● 熟悉 Redis 缓存应用，持久化机制，主从复制原理，哨兵机制
                    ● 熟悉 Linux 操作系统常用命令，进行项目环境搭建，部署及维护
                    ● 熟悉 Docker 容器化技术，常用命令，镜像容器操作，Jenkins CI/CD 等
                    ● 熟练解决各种线上问题，有各类技术问题的排查及解决经验
                    ● 熟悉 Clean Code 原则，熟练掌握开发规范，并在项目中使用过各种设计模式。
                    `
                },
                works: [
                    {
                        company: "杭州鸿鹄智联科技有限公司",
                        position: "架构师",
                        duration: "2023.10-至今",
                        content: `
                    1. 负责IoT系统业务梳理，系统架构设计,业务功能设计
                    2. 负责LIMS、LES、KDMS、MES等多个系统的开发设计工作
                    3. 负责日常任务分配，管理工作
                    4. 负责技术难点攻克与公司内部技术培训
                    `
                    },
                    {
                        company: "河北威拓信息技术有限公司",
                        position: "项目经理",
                        duration: "2019.4-2023.10",
                        content: `
                    1. 负责全国农业综合执法信息化平台业务梳理，系统架构设计
                    2. 负责智慧未来城、中影巴可易服务平台、智慧燃气预警平台、CRM、ERP等多个项目从0到1落地
                    3. 负责系统日常维护升级优化
                    4. 负责日常任务分配，管理工作
                    `
                    },
                    {
                        company: "外运发展有限公司",
                        position: "全栈工程师",
                        duration: "2016.11-2019.4",
                        content: `
                    1. 参与跨境电商操作平台项目对接，包括需求、业务设计、数据库设计、接口开发，页面开发整个流程
                    2. 负责跨境电商操作平台与美国Wish、中东PDE、印尼Lazada业务的开发
                    3. 负责与菜鸟、Wish、PDE、Lazada客户沟通进行业务梳理、需求分析、系统对接、问题跟进
                    4. 负责WMS、CMIS、轨迹爬虫、报表系统等多个项目的开发与维护
                    `
                    },
                    {
                        company: "北京用友审计有限公司",
                        position: "Java开发工程师",
                        duration: "2015.04-2016.11",
                        content: `
                    1. 参与12306审计系统开发
                    2. 参与金融街、大地集团、长安汽车审计系统开发与设计
                    3. 与客户沟通进行业务梳理、需求分析，参与系统对接、问题跟进
                    4. 负责项目的日常运维
                    `
                    }
                ],
                projects: [
                    {
                        name: "鸿鹄IoT平台",
                        position: "平台架构师、项目经理",
                        skill: "SpringCloud Ailbaba、MyBatisPlus、Nacos、SpringCloud Gateway、Feign、Spring Security、Spring Authorization Server、Sentinel、AKKA-Actor、MySQL、TDengine、Redis、Minio、ELK、DM、Kafka、XXL-JOB、MQTT、Docker",
                        desc: `由于工业设备品种繁多，系统独立性强，因此需要投入大量人力成本去管理维护这些设备，但即使如此，还是存在诸多问题，例如设备发生异常后无法做出及时反馈，问题发现后解决流程极为繁琐等。为解决或极大避免此类问题，我们开发了IoT设备管理平台，通过外接DTU方式将各类设备接入物联网云平台做统一管理，本项目包含DTU管理、设备管理、场景联动、数据转发、节点管理、大屏展示、影子数据、。`,
                        content: `
                        ● 本人在此项目中担任架构师、项目经理角色，主要负责项目架构设计、项目管理、任务分配，以及核心功能开发。
                        ● Web应用端整体采用前后端分离技术。Web后端分成Framework、Data、Share、Web四层，Framework层主要定义了基础返回模型、分页模型、数据异常模型、通用异常码、通用工具类等，Data层主要定义了EF的DBContext，Share层提供了一系列通用服务以及接口，Web层则主要定义一系列内外部访问接口控制器，采用.NetCore作为基础开发框架、EF作为数据库操作引擎、Log4Net作为日志引擎、OSS作为日志和文件存储介质、Swagger用于后端调试、SignIR用于前后端通信、Jwt作为Session认证鉴权协议、ServiceProvider用于依赖注入。Web前端采用Vue、ElementUI作为基础单页面应用框架，vue用于页面、页面组件开发，vue-router用于页面路由配置，vux用于页面状态管理，axios用于接口异步调用。
                        ● 后台服务端分为定时任务和消息处理两大处理模式，整体技术框架与Web端一致，采用云平台函数计算服务进行部署。
                        ● 数据库端采用PowerDesigner设计，Mysql作为本项目数据库引擎，TDengine作为时序数据库，部署上采用读写分离、主从设计，提升了高可用性。
                        ● 云平台端适配了华为云Azure、亚马逊云AWS、阿里云Aliyun。主要包含实时消息流处理、定时任务、站点部署。对于实时消息流处理，采用物联网平台（高效MQTT）接收来自设备的消息，通过配置Topic规则引擎，将采集上的数据流转至DataHub（队列缓冲），到达DataHub的数据会同步两份，一份同步到TDengine数据仓库，后期可进行大数据分析，另一份同步到函数计算，函数计算经过业务处理对数据进行清理后再流转至业务数据库中。
                        `
                    },
                    {
                        name: "北汽福田山东多功能KDMS系统",
                        position: "全栈工程师",
                        skill: "SpringCloud Ailbaba、MyBatisPlus、Nacos、SpringCloud Gateway、JWT、MySQL、Redis、Minio、ELK、XXL-JOB、Docker",
                        desc: `针对潍坊 KD 工厂包装业务存在的手动统计低效、系统孤岛、现场操作不便等问题，引入物联网、5G、大数据等技术，构建覆盖订单协同、计划管理、包装生产、仓储物流、质量追溯全流程的数字化管理系统。项目实现 KD 工厂全业务链数字化打通，整合 KDBOM、EP、IDM、SRM、TMS 等 10 + 系统，达成生产透明化、质量可追溯、物流智能化目标，提升包装效率 30%+，降低质量风险 25% 。`,
                        content: `
                        ● 负责KD车间微服务集群设计与开发，基于 Spring Cloud Alibaba 构建微服务架构，实现MES数据对接、收发存、包装发运等核心服务，整合自动分拣线、称重设备、缠膜机等硬件数据，支撑MES\LES流程可视化展示。
                        ● 基于 OAuth2.0 + JWT 的 API 授权机制进行系统鉴权服务。并实现了除本平台外的第三方登录。
                        ● 通过热点数据预热、多级缓存、异步化编程等方式解决热门数据接口耗时长的问题，整体性能提升30%以上。
                        ● 慢SQL优化，通过索引重建、适当反范式、批量执行等方式提升SQL执行效率，将接口平均耗时从1500ms降至80ms。
                        ● 通过热点数据预热、多级缓存、异步化编程等方式解决热门数据接口耗时长的问题，整体性能提升30%以上。
                        ● 基于Redis实现库存扣减，避免高并发场景下出现库存不对等等问题。
                        ● 基于本地消息表实现分布式事务，解决分布式场景下的数据一致性问题。。
                        ● 主导 KDMS 与周边系统（SRM/TMS/WCS等）的接口开发，采用 WebService 与 WebApi 混合架，解决系统孤岛问题，实现订单、物流数据实时同步。
                        ● 搭建大屏监控系统，采用 Vue+Element UI 前端架构，实现多维度数据可视化（生产进度、质量指标、物流状态），支撑管理层实时决策。
                        ● 独立开发 PDA 移动端应用，基于 Uniapp 框架，实现装箱发运、质量问题上报、生产拉动、质检入库、包装任务等功能，提升现场作业效率60%。
                        `
                    },
                    {
                        name: "优信CRM",
                        position: "项目经理、全栈工程师",
                        skill: "SpringCloud Ailbaba、MyBatisPlus、Nacos、SpringCloud Gateway、Feign、Spring Security、Spring Authorization Server、MySQL、Redis、Minio、ELK、RabbitMQ、XXL-JOB、Seata、Docker",
                        desc: `优信CRM是一个能灵活适应不同规模企业的CRM系统。主要模块包括：线索、线索池、客户、公海客户、跟进、联系人、报价、合同、回款计划、回款、产品、工作日/周报、工作协同、微信名片等。优信CRM也是我全程参与开发设计并完成从0到1的一个项目。`,
                        content: `
                        ● 作为项目经理，主导技术建设方向，团队工作分工。负责了团队同学的培养与定期CR，帮助大家共同成长。
                        ● 负责项目SAAS架构搭建、CRM主模块与ERP模块的核心功能开发工作。
                        ● 排查并解决各种线上问题，如慢SQL、数据库死锁、CPU打满、LOAD飙高等问题。
                        ● 根据积木报表搭建系统报表功能。
                        ● 引入 ElasticSearch 解决管理人员的订单查询的性能差问题，并解决了深分页问题。
                        ● 基于XXL-JOB的分片实现分库分表后的扫表，提升扫表效率，降低延迟。
                        ● 基于 Redis 预扣减+MQ 异步化+MySQL乐观锁，实现QPS 500的秒杀抢购，并解决库存超卖问题。
                        ● 引入 ShardingJDBC 对超过2000万的数据做分库分表。
                        ● 基于责任链模式，在下单环节进行多维度的前置校验，提升代码的可扩展性。
                        `
                    },
                    {
                        name: "乐讯手机商城",
                        position: "项目经理、全栈工程师",
                        skill: "SpringCloud Ailbaba、MyBatisPlus、Nacos、SpringCloud Gateway、Feign、Spring Security、Spring Authorization Server、MySQL、Redis、Minio、ELK、RabbitMQ、XXL-JOB、Seata、Docker",
                        desc: `优信CRM是一个能灵活适应不同规模企业的CRM系统。主要模块包括：线索、线索池、客户、公海客户、跟进、联系人、报价、合同、回款计划、回款、产品、工作日/周报、工作协同、微信名片等。优信CRM也是我全程参与开发设计并完成从0到1的一个项目。`,
                        content: `
                        ● 作为项目经理，主导技术建设方向，团队工作分工。负责了团队同学的培养与定期CR，帮助大家共同成长。
                        ● 负责项目SAAS架构搭建、CRM主模块与ERP模块的核心功能开发工作。
                        ● 排查并解决各种线上问题，如慢SQL、数据库死锁、CPU打满、LOAD飙高等问题。
                        ● 根据积木报表搭建系统报表功能。
                        ● 引入 ElasticSearch 解决管理人员的订单查询的性能差问题，并解决了深分页问题。
                        ● 基于XXL-JOB的分片实现分库分表后的扫表，提升扫表效率，降低延迟。
                        ● 基于 Redis 预扣减+MQ 异步化+MySQL乐观锁，实现QPS 500的秒杀抢购，并解决库存超卖问题。
                        ● 引入 ShardingJDBC 对超过2000万的数据做分库分表。
                        ● 基于责任链模式，在下单环节进行多维度的前置校验，提升代码的可扩展性。
                        `
                    },
                    {
                        name: "跨境电商操作平台",
                        position: "全栈工程师",
                        skill: "SpringCloud Ailbaba、MyBatisPlus、Nacos、SpringCloud Gateway、Feign、Spring Security、Spring Authorization Server、MySQL、Redis、Minio、ELK、RabbitMQ、XXL-JOB、Seata、Docker",
                        desc: `该系统是与阿里菜鸟物流合作的跨境进出口系统。与美国 Amazon 和 Wish，网易考拉， 中东 PDE，印尼 Lazada 进行商业合作，包括陆运海运空运。主要负责该系统的对接 工作，大包扫描，分拣装袋，派送时效，定时报表，轨迹爬取，组织架构，扫码入 库，配舱装袋等功能。`,
                        content: `
                        ● 作为项目经理，主导技术建设方向，团队工作分工。负责了团队同学的培养与定期CR，帮助大家共同成长。
                        ● 负责项目SAAS架构搭建、CRM主模块与ERP模块的核心功能开发工作。
                        ● 排查并解决各种线上问题，如慢SQL、数据库死锁、CPU打满、LOAD飙高等问题。
                        ● 根据积木报表搭建系统报表功能。
                        ● 引入 ElasticSearch 解决管理人员的订单查询的性能差问题，并解决了深分页问题。
                        ● 基于XXL-JOB的分片实现分库分表后的扫表，提升扫表效率，降低延迟。
                        ● 基于 Redis 预扣减+MQ 异步化+MySQL乐观锁，实现QPS 500的秒杀抢购，并解决库存超卖问题。
                        ● 引入 ShardingJDBC 对超过2000万的数据做分库分表。
                        ● 基于责任链模式，在下单环节进行多维度的前置校验，提升代码的可扩展性。
                        `
                    }
                ],
                certificates: ["计算机二级", "英语四级", "大模型开发工程师"],
                educations: [
                    {
                        school: "河北大学工商学院",
                        level: "本科",
                        professional: "自动化",
                        duration: "2011-2015",
                        content: ``
                    }
                ],
                achievement: [
                    {
                        name: "个人博客",
                        address: "https://www.cnblogs.com/leepandar/"
                    },
                    {
                        name: "简书",
                        address: "https://www.jianshu.com/u/4e67854d8dc4"
                    },
                    {
                        name: "腾讯云",
                        address: "https://cloud.tencent.com/developer/column/78320"
                    },
                    {
                        name: "掘金",
                        address: "https://juejin.cn/user/1433418894949143"
                    },
                    {
                        name: "CSDN",
                        address: "https://blog.csdn.net/Devilli0310"
                    },
                    {
                        name: "公众号",
                        address: "国产程序员"
                    },
                    {
                        name: "GitHub",
                        address: "https://github.com/leepandar"
                    }
                ],
                evaluation: "具备高度的责任心和敬业精神，在过往项目中始终确保任务按时高质量完成。拥有良好的团队协作能力，善于与不同背景的同事沟通协作，充分发挥自身技术优势，推动项目进展。与前端、测试、运维等团队密切配合，及时解决跨团队协作中的技术问题，促进项目顺利推进。保持对新技术的关注和学习热情，能够快速掌握并应用到实际工作中。"
            },
            loading: {}
        }
    }, created() {
        this.loading = this.$loading({
            lock: true,
            text: 'Loading',
            spinner: 'el-icon-loading',
            background: 'rgba(0, 0, 0, 0.7)'
        });
    }, mounted() {
        this.loading.close();
    }
})
