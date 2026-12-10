# 合并与验收
唯一新增目录 modules/four-season-clock/，不替换主项目。未来整合者应先核对 checkpoint 最新版本，再将 core.js、calendar-data.js 与组件放入小程序相应子目录；日历应以宿主单一数据源为准，并适配 expandTerms 的精度、来源及覆盖字段，勿保留两个可独立更新的数据源。Web 共享核心。
API resolveClock(epochMs, calendar, {offsetMinutes,mode})；annual.status=preview/out-of-coverage/missing-season-boundary；daily.progress 为时辰进度，不是经络速度。时区采用明确偏移；宿主支持 IANA 时区时可转换当刻偏移，历史预览不能复用当前 DST 偏移。
验收：1440分钟全覆盖，12时辰切换，跨午夜，四季18日边界、跨年、资料缺失、非法日期、模式一致；UI 真机验收、精确节气时刻、人体图审校另设阻断项。不得合并或部署，未经审核的路径不可发布。
三维人体数据接口建议：channelId、side、view、orderedPoints、sourceEdition、license、reviewStatus、reviewer、reviewedAt。只有 approved 才渲染；左右侧按来源标注，复杂分支分开存储。人体资源与规则引擎解耦。
