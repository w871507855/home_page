# 服务导航页面

一个基于 React + TypeScript 的服务导航页面，支持根据访问方式（内网/公网/域名）自动切换服务链接，并支持配置文件热加载。

## 功能特性

- **智能访问识别**：自动判断访问来源是内网 IP、公网 IP 还是域名
- **动态链接切换**：内网访问显示内网链接，公网/域名访问显示公网链接
- **配置热加载**：修改配置文件后页面自动更新（无需重启）
- **Docker 部署**：支持 Docker 容器化部署，配置文件可外部挂载

## 项目结构

```
home-page/
├── config/
│   └── services.yml          # 服务配置文件
├── src/
│   ├── components/
│   │   ├── NavigationPage.tsx # 主导航页面
│   │   ├── ServiceCard.tsx    # 服务卡片组件
│   │   └── AccessStatus.tsx   # 访问状态组件
│   ├── utils/
│   │   ├── ipDetector.ts      # IP 判断工具
│   │   └── configLoader.ts    # 配置加载工具
│   ├── index.css              # 样式文件
│   └── main.tsx               # 入口文件
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
└── package.json
```

## 更新链接内容

编辑 `config/services.yml` 文件，添加或修改服务配置：

```yaml
services:
  - name: 服务名称
    icon: 🚀           # emoji 图标
    internal_url: http://内网IP:端口   # 内网访问链接
    external_url: https://公网域名      # 公网访问链接
```

**配置说明**：

| 字段 | 说明 |
|------|------|
| `name` | 服务名称，显示在卡片上 |
| `icon` | 服务图标，支持 emoji |
| `internal_url` | 内网访问地址（通过内网 IP 访问时显示） |
| `external_url` | 公网访问地址（通过公网 IP 或域名访问时显示） |

**修改配置后**，页面会自动检测并加载最新配置，无需重启服务。

## 启动项目

### 开发环境

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

访问地址：`http://localhost:5173`

### 生产环境（Docker）

```bash
# 构建镜像并启动容器
docker compose up -d --build

# 查看容器状态
docker compose ps

# 停止容器
docker compose down
```

访问地址：`http://服务器IP:5173`

### 配置文件挂载

Docker 容器启动时会自动将宿主机的 `config/` 目录挂载到容器内，修改宿主机的 `config/services.yml` 文件即可实时更新服务列表。

## 内网/公网识别规则

页面通过检测访问地址的主机名来判断访问类型：

- **内网访问**：访问 IP 属于以下私有 IP 段
  - 10.x.x.x
  - 172.16.x.x ~ 172.31.x.x
  - 192.168.x.x
  - 127.x.x.x
  - 169.254.x.x
  - IPv6 本地地址（fc00::/7, fe80::/10）

- **公网访问**：访问 IP 不属于私有 IP 段，或通过域名访问

## 技术栈

- React 18
- TypeScript
- Vite 5
- js-yaml
- Docker / nginx
