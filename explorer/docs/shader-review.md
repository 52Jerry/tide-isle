# 光影准备与旋转构件

0.12 在显示主岛前准备已构建场景的着色器，同时覆盖有阴影和无阴影两种画质。设计台仅准备当前所选建筑、角色与地面；后来选择其他建筑不属于启动预热的完整覆盖范围。界面显示“正在准备光影”，仍沿用原有 12 秒入口、7 秒素材、20 秒场景截止。

实现使用 renderer.compile(object, camera, scene)，保留实际层级与场景光照。每轮累计约 8 毫秒后让出任务；单次浏览器或驱动调用仍可能超过此预算。在本地固定的 Three.js r180 中，从 renderer.info.programs 取得原生程序，通过 KHR_parallel_shader_compile 轮询完成状态，完成后检查链接结果。没有扩展时也先给界面一次调度机会，但同步原生调用仍可能阻塞；不能据此宣称所有引擎已无启动停顿。

取消、上下文丢失或场景销毁会停止后续编译和轮询；每次退出恢复原阴影设置。没有使用无法取消的库内 compileAsync 定时轮询，避免销毁后再次访问渲染器程序状态。升级 Three.js 时应复核原生程序接口与这条生命周期约束。

风车的初始静态包围盒未完全覆盖旋转后的叶片尖端，实测最高点超出约 6.3 毫米。现在记录转轴局部的完整旋转范围，供镜头粗筛使用，最终仍由真实网格射线决定遮挡；检测前更新当前矩阵。自动测试覆盖每 5 度、共 72 个角度的实际顶点，以及带世界平移的尖端射线命中。

页面控制器 app.js 和 architecture-studio.js 分别构建为无运行分块依赖的单文件，降低入口加载链长度。world.js 和 architecture-renderer.js 继续按需加载，并共享三维代码。构建清单记录直接依赖，测试同时验证依赖在生成物中存在。

0.12 自动测试共 77 项。该版各浏览器证据、最终路线和取消测试的实际范围见 verification-0.12.0.json；原始测量放在任务目录 outputs。稳定帧率、真实手机、长期运行和角色商业权益的验收继续保留，不以预热或一次恢复测试替代。

## 0.13 无并行扩展时的响应

本机 Firefox 158.0 未提供 KHR 扩展。0.12 的逐对象编译虽有任务间隙，仍会积压尚未检查的程序。完整 WebGL 调用计时观察到 shaderSource 单次阻塞 6482 ms，同轮 20 ms 心跳最大间隔 6507 ms；不能仅据此断言具体驱动内部实现。

0.13 在每个对象编译后检查新增程序的 LINK_STATUS，在每次原生等待后让出任务；已检查的程序不重复检查。支持 KHR 的路径继续在全部程序就绪后检查结果。取消或销毁会在下一个原生调用之前停止，阴影设置恢复原值。

最终同机独立上下文采样中，shaderSource 最大 1 ms，链接检查最大 203 ms，心跳最大间隔 538 ms。总启动由该轮基线 8757 ms 变为 9609 ms，准备本身 8358 ms，因此这次是响应能力的取舍，不宣称加快总启动。单次原生调用不能被页面中断，浏览器、驱动和缓存均会影响结果；这些有限样本不是跨设备上限保证。

实际 Firefox 390×844 操作覆盖准备中的阅读跳转、设计台取消和重开；自动测试增加无扩展时的提交顺序、取消、销毁后停止调用和链接失败，合计 81 项。详细范围与截止模拟见 verification-0.13.0.json。

接口依据：[Three.js WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer)、[KHR_parallel_shader_compile](https://registry.khronos.org/webgl/extensions/KHR_parallel_shader_compile/)。具体实现以项目随附 r180 源码和锁定版本为准。

场景会话也使用 performance.now 计算实际经过时间；在准备检查点和接收完成结果前重新检查截止。定时器若被长任务延迟，超时结果仍不能进入就绪状态。已经就绪的场景不会因启动时限而在 20 秒后关闭。两项新增测试先在旧逻辑上复现失败，再验证阻塞后返回与主动检查均会取消；其他生命周期测试同时保留。


## 0.20 首次使用的参数缓存

随附r180的 WebGLProgram.getUniforms/getAttributes 会在首次使用时填充参数缓存并检查 shader diagnostics。CPU诊断路线曾在就绪后观察到 getProgramInfoLog 热点。prepareSceneShaders 现在在链接完成后调用两者：有KHR时等待全部原生program完成，再按8ms时间片预热；无KHR时在每个新program链接检查后预热，再交还事件循环。相同原生program只处理一次，错误检查保持开启。

每个原生调用前后与让出后检查取消/上下文/会话实际截止。某次查询阻塞时，JavaScript不能强行中断该原生调用；控制返回后会阻止下一次查询和后续场景就绪。返回 preparation.reflectedPrograms/reflectionMs。最终桌面路线94个准备program全部反射，暖缓存反射约20.4ms；整个90秒漫游期间getProgramInfoLog为0次，仍有最长约145.9ms长帧，不据此声明卡顿全部解决或跨设备启动加快。

新测试覆盖两种编译路径、重复program、反射错误、Uniforms期间取消后不访问Attributes或下一program。真实阻塞与重试范围见 verification-0.20.0.json；入口12秒、素材7秒和场景20秒截止没有提高。

## 0.32 预热策略与材质绑定

主岛固定standard准备当前有阴影档，自动standard仍完整覆盖两档。首次切换冷档位通过quality-preparation.js取得同一renderer的串行操作，沿用prepareSceneShaders的可取消编译、LINK_STATUS校验和getUniforms/getAttributes反射。所有新程序校验完成才缓存该档位；取消、失败和超时不把部分工作标为完成。自动standard的94个材质程序及94次反射有单独浏览器证据，自动降档未增加getProgramInfoLog查询或冷准备。

prepareSceneShaders在原生锁获得后调用onPreparing，并读取动态includeUnshadowed策略，允许初始加载接收排队期间最新偏好。临时shadowEnabled在finally恢复；编译另一档位后设置每个共享材质needsUpdate，防止currentProgram仍指向临时无阴影程序。两档初始预热也恢复正确绑定。既有每程序校验、反射、错误检查和原始截止均保留。

程序数量指renderer.info.programs中已编译的材质程序，包含准备过程中已有的项目；阴影深度等程序可能在实际绘制中新增。没有声称94覆盖全部未来渲染程序，也未修改r180源码。外部小批链接和着色器复用探索未采用；精确源码复用探针没有验证其拦截命中实际运行包，不能形成性能结论。被拒绝/无效的实验记录只保存在任务outputs，见verification-0.32.0.json。

## 0.33 按实际准备争用选择初始自动档位

主岛仅在初始无KHR准备时通过Web Locks的ifAvailable探测同名原生锁。即时获得的锁保持到完整准备结束；未获得则进入原来的可取消FIFO队列。进入后再次读取最新偏好；只有auto在检测到争用时使用lite，诊断原因为startup-contention。标准/流畅手动选择保持，auto记录也不被改写。没有争用的桌面auto仍准备94个材质程序/94次反射；争用auto只完整准备实际使用的47个lite程序/47次反射。后续显式标准或重新启用auto沿用有界冷准备，并在所需档位全部校验后提交。

依据[Web Locks标准](https://www.w3.org/TR/web-locks/#dom-lockmanager-request)，ifAvailable不能与signal同时传递。探测不传signal，在授予检查点拒绝已经取消/销毁的工作；普通排队仍传signal。候选首轮错误组合触发NotSupportedError后双页均超时，已在发布前修正；原始失败及原生API探针留在任务outputs。自动测试覆盖即时授予、真实争用、探测后取消、授予时取消及错误不重放。原7/12/20秒截止、手动准备20秒与照片5秒不变。

本轮另做了确认命中运行分块的着色器精确源码复用ABBA探针，创建数210→150，但准备只减少约1秒，销毁后仍有14个未删除着色器；没有采用。减去弱补光的ABBA也无稳定启动收益，没有采用。厂商库、灯光、材质与角色未因此修改。范围与最终检查见verification-0.33.0.json。
