# Babel版本对比演示

这个monorepo项目演示了不同Babel版本对ES语法的支持情况。

## 项目结构

```
babel-versions-demo/
├── babel6/           # Babel 6.26.0
├── babel7.0/         # Babel 7.0.0  
├── babel7.9/         # Babel 7.9.0
├── shared/           # 共享的测试代码
└── package.json      # 根目录配置
```

## 测试的ES语法

| 语法特性 | ES版本 | Babel 6 | Babel 7.0 | Babel 7.9 |
|---------|--------|---------|-----------|-----------|
| 指数运算符 (`**`) | ES2016 | ✅ | ✅ | ✅ |
| async/await | ES2017 | ❌ 编译错误 | ✅ | ✅ |
| Rest/Spread属性 | ES2018 | ❌ 编译错误 | ✅ | ✅ |
| Array.flat() | ES2019 | ❌ 编译错误 | ✅ | ✅ |
| 可选链 (`?.`) | ES2020 | ❌ 编译错误 | ❌ 编译错误 | ✅ |
| 空值合并 (`??`) | ES2020 | ❌ 编译错误 | ❌ 编译错误 | ✅ |
| BigInt | ES2020 | ❌ 编译错误 | ❌ 编译错误 | ✅ |
| 逻辑赋值 | ES2021 | ❌ 编译错误 | ❌ 编译错误 | ✅ |
| 私有字段 (`#`) | ES2022 | ❌ 编译错误 | ❌ 编译错误 | ✅ |

## 实际测试结果

### Babel 6.26.0
- **编译结果**: ❌ 编译失败
- **错误信息**: `SyntaxError: Unexpected token (32:34)` - 不支持可选链操作符
- **支持范围**: 仅支持ES2015及之前语法

### Babel 7.0.0  
- **编译结果**: ✅ 编译成功
- **运行结果**: 部分功能正常，ES2020+语法未转换
- **支持范围**: ES2016-ES2019

### Babel 7.9.0
- **编译结果**: ✅ 编译成功  
- **运行结果**: ✅ 完全正常
- **支持范围**: ES2016-ES2022

## 快速开始

### 1. 安装所有依赖
```bash
npm run install:all
```

### 2. 编译所有版本
```bash
npm run build:all
```

### 3. 测试所有版本
```bash
npm run test:all
```

## 单独测试

### Babel 6
```bash
cd babel6
npm install
npm run build    # 会报错，不支持新语法
npm start        # 运行编译后的代码
```

### Babel 7.0
```bash
cd babel7.0
npm install
npm run build    # 部分支持
npm start
```

### Babel 7.9
```bash
cd babel7.9
npm install
npm run build    # 完全支持
npm start
```

## 预期结果

- **Babel 6**: 编译时报错，不支持ES2017+语法
- **Babel 7.0**: 支持ES2017-ES2019，不支持ES2020+
- **Babel 7.9**: 支持所有测试的语法

## 学习要点

1. **Babel 6 vs 7**: 架构完全不同，配置方式也不同
2. **语法支持**: 新版本Babel支持更多ES特性
3. **编译错误**: 老版本Babel会在编译时报错
4. **运行时错误**: 某些API需要polyfill支持
