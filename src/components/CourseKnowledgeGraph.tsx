import {
    ReactFlow,
    Controls,
    Background,
    useNodesState,
    useEdgesState,
    Handle,
    Position,
    NodeProps,
    Edge
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { courses } from '../data/courses';
import { UserData } from '../App';
import { X, Star, Lock, Sparkles, Orbit } from 'lucide-react';

interface StarNodeData extends Record<string, unknown> {
    label: string;
    status: 'completed' | 'ongoing' | 'locked' | 'category' | 'root';
    size?: number;
    completionPct?: number;
}

// Custom Star Node Component
const StarNode = ({ data, selected }: NodeProps) => {
    const nodeData = data as StarNodeData;
    const size = nodeData.size || 60;

    // Visual variations based on status
    const getStyles = (): React.CSSProperties => {
        const baseStyle: React.CSSProperties = {
            transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        };

        switch (nodeData.status) {
            case 'completed':
                return {
                    ...baseStyle,
                    background: 'radial-gradient(circle at 30% 30%, #FCD34D, #F59E0B)', // amber-300 to amber-500
                    boxShadow: '0 0 30px rgba(251, 191, 36, 0.6), 0 0 60px rgba(251, 191, 36, 0.3), inset 0 0 20px rgba(255, 255, 255, 0.5)',
                    border: '2px solid rgba(255, 255, 255, 0.8)',
                    zIndex: 10,
                };
            case 'ongoing':
                return {
                    ...baseStyle,
                    background: 'radial-gradient(circle at 30% 30%, #67E8F9, #06B6D4)', // cyan-300 to cyan-500
                    boxShadow: '0 0 25px rgba(34, 211, 238, 0.5), 0 0 50px rgba(34, 211, 238, 0.2), inset 0 0 15px rgba(255, 255, 255, 0.6)',
                    border: '2px solid rgba(255, 255, 255, 0.9)',
                    zIndex: 10,
                };
            case 'locked':
                return {
                    ...baseStyle,
                    background: 'radial-gradient(circle at 30% 30%, #475569, #1E293B)', // slate-600 to slate-800
                    boxShadow: '0 0 10px rgba(0, 0, 0, 0.5), inset 0 0 10px rgba(0, 0, 0, 0.8)',
                    border: '1px solid rgba(148, 163, 184, 0.2)',
                    opacity: 0.7,
                };
            case 'category':
                return {
                    ...baseStyle,
                    background: 'radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, rgba(30, 27, 75, 0) 70%)', // indigo glow
                    border: '1px dashed rgba(165, 180, 252, 0.3)',
                    backdropFilter: 'blur(2px)',
                };
            case 'root':
                return {
                    ...baseStyle,
                    background: 'radial-gradient(circle at 50% 50%, #FFFFFF, #E0E7FF, #818CF8)',
                    boxShadow: '0 0 60px rgba(129, 140, 248, 0.6), 0 0 100px rgba(129, 140, 248, 0.3)',
                    zIndex: 20,
                };
            default:
                return baseStyle;
        }
    };

    const isCategory = nodeData.status === 'category';
    const isRoot = nodeData.status === 'root';
    const statusStyle = getStyles();

    return (
        <div
            className={`group relative flex items-center justify-center rounded-full ${nodeData.status === 'ongoing' ? 'animate-pulse-slow' : ''}`}
            style={{
                width: size,
                height: size,
                borderRadius: '50%',
                cursor: 'pointer',
                transform: selected ? 'scale(1.15)' : 'scale(1)',
                ...statusStyle
            }}
        >
            <Handle type="target" position={Position.Top} className="opacity-0" />

            {/* Inner Content / Icon */}
            <div className="flex items-center justify-center relative z-10 w-full h-full">
                {nodeData.status === 'completed' && (
                    <Star className="w-1/2 h-1/2 text-white fill-white drop-shadow-md" strokeWidth={2.5} />
                )}
                {nodeData.status === 'ongoing' && (
                    <div className="absolute inset-0 rounded-full border-4 border-white/30 border-t-white animate-spin-slow" />
                )}
                {nodeData.status === 'locked' && (
                    <Lock className="w-1/3 h-1/3 text-slate-400/80" strokeWidth={2} />
                )}
                {isRoot && (
                    <Sparkles className="w-1/2 h-1/2 text-indigo-900 fill-indigo-100 animate-pulse" />
                )}
            </div>

            {/* Orbital Rings for Ongoing */}
            {nodeData.status === 'ongoing' && (
                <>
                    <div className="absolute -inset-2 rounded-full border border-cyan-400/30 animate-ping-slow" style={{ animationDuration: '3s' }} />
                    <div className="absolute -inset-8 rounded-full border border-cyan-500/10" />
                </>
            )}

            {/* Label Tooltip/Caption */}
            <div
                className={`absolute left-1/2 transform -translate-x-1/2 transition-all duration-300 pointer-events-none
                    ${isCategory || isRoot ? 'opacity-100 top-1/2 -translate-y-1/2' : 'opacity-0 group-hover:opacity-100 top-[110%]'}
                `}
                style={{
                    width: isCategory ? 120 : 'auto',
                    textAlign: 'center',
                    zIndex: 50,
                }}
            >
                {isCategory ? (
                    <span className="text-indigo-200 text-[10px] font-bold tracking-[0.2em] uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                        {nodeData.label}
                    </span>
                ) : (
                    <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700/50 px-3 py-1.5 rounded-lg shadow-xl translate-y-2 whitespace-nowrap">
                        <p className="text-white text-xs font-bold">{nodeData.label}</p>
                        {typeof nodeData.completionPct === 'number' && (
                            <p className="text-slate-400 text-[10px] mt-0.5">{nodeData.completionPct}% Complete</p>
                        )}
                    </div>
                )}
            </div>

            <Handle type="source" position={Position.Bottom} className="opacity-0" />
        </div>
    );
};

const nodeTypes = {
    star: StarNode,
};

interface CourseKnowledgeGraphProps {
    userData: UserData;
    onNavigate: (page: any) => void;
    onClose: () => void;
}

export function CourseKnowledgeGraph({ userData, onClose }: CourseKnowledgeGraphProps) {
    // Generate initial nodes and edges from courses data
    const generateInitialData = () => {
        const nodes = [];
        const edges: Edge[] = [];
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        // Central "Universe" Node
        nodes.push({
            id: 'root',
            type: 'star',
            position: { x: centerX - 50, y: centerY - 50 },
            data: { label: 'My Universe', size: 100, status: 'root' },
        });

        // Categories (Constellations)
        const distinctCategories = Array.from(new Set(courses.map(c => c.category)));
        const catRadius = 300;

        distinctCategories.forEach((cat, idx) => {
            const angle = (idx / distinctCategories.length) * 2 * Math.PI - (Math.PI / 2); // Start from top
            const x = centerX - 45 + catRadius * Math.cos(angle);
            const y = centerY - 45 + catRadius * Math.sin(angle);
            const catId = `cat-${cat}`;

            nodes.push({
                id: catId,
                type: 'star',
                position: { x, y },
                data: {
                    label: cat,
                    size: 90,
                    status: 'category'
                },
            });

            edges.push({
                id: `e-root-${catId}`,
                source: 'root',
                target: catId,
                type: 'default',
                style: {
                    stroke: 'url(#gradient-edge)',
                    strokeWidth: 2,
                    strokeDasharray: '5 5',
                    opacity: 0.3
                }
            });

            // Courses (Stars)
            const catCourses = courses.filter(c => c.category === cat);
            const courseRadius = 140;

            catCourses.forEach((course) => {
                // Randomize placement around category to look like a constellation
                // Use deterministic random based on string char code sum to keep positions stable if needed, but Math.random OK for now if consistent
                const cAngle = angle + (Math.random() * 1.5 - 0.75);
                const dist = courseRadius + (Math.random() * 80 - 40);

                const cx = x + dist * Math.cos(cAngle);
                const cy = y + dist * Math.sin(cAngle);

                // Determine Status
                let status: 'completed' | 'ongoing' | 'locked' = 'locked';
                const isEnrolled = userData.enrolledCourses.includes(course.id);
                let pct = 0;

                if (isEnrolled) {
                    pct = course.progress || 0; // Assuming dynamic progress is passed or default
                    // Override with user specific progress if matched from logic
                    if (userData.courseProgress > 0 && course.id === 1) pct = userData.courseProgress; // Mock override

                    status = (pct >= 100) ? 'completed' : 'ongoing';
                }

                nodes.push({
                    id: `course-${course.id}`,
                    type: 'star',
                    position: { x: cx, y: cy },
                    data: {
                        label: course.title,
                        status: status,
                        size: status === 'locked' ? 25 : 50,
                        completionPct: pct
                    },
                });

                edges.push({
                    id: `e-${catId}-course-${course.id}`,
                    source: catId,
                    target: `course-${course.id}`,
                    type: 'straight',
                    style: {
                        stroke: status === 'locked' ? '#334155' : 'rgba(255,255,255,0.4)',
                        strokeWidth: status === 'locked' ? 1 : 1.5,
                        opacity: status === 'locked' ? 0.3 : 0.8
                    }
                });
            });
        });

        return { nodes, edges };
    };

    const initialData = generateInitialData();
    const [nodes, , onNodesChange] = useNodesState(initialData.nodes);
    const [edges, , onEdgesChange] = useEdgesState(initialData.edges);

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            background: 'radial-gradient(circle at center, #1e1b4b 0%, #0f172a 40%, #020617 100%)', // deep cosmic gradient
            zIndex: 100,
            display: 'flex',
            flexDirection: 'column',
            fontFamily: 'system-ui, sans-serif',
            overflow: 'hidden'
        }}>
            {/* SVG Definitions for Gradients */}
            <svg style={{ position: 'absolute', width: 0, height: 0 }}>
                <defs>
                    <linearGradient id="gradient-edge" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(99, 102, 241, 0)" />
                        <stop offset="50%" stopColor="rgba(99, 102, 241, 0.5)" />
                        <stop offset="100%" stopColor="rgba(99, 102, 241, 0)" />
                    </linearGradient>
                </defs>
            </svg>

            {/* Stars Background Effect (CSS only for perf) */}
            <div className="absolute inset-0 pointer-events-none opacity-40"
                style={{
                    backgroundImage: 'radial-gradient(1px 1px at 20px 30px, #fff, rgba(0,0,0,0)), radial-gradient(1px 1px at 40px 70px, #fff, rgba(0,0,0,0)), radial-gradient(1px 1px at 50px 160px, #fff, rgba(0,0,0,0)), radial-gradient(2px 2px at 90px 40px, #fff, rgba(0,0,0,0)), radial-gradient(2px 2px at 130px 80px, #fff, rgba(0,0,0,0))',
                    backgroundSize: '200px 200px',
                    animation: 'pulse 8s ease-in-out infinite alternate'
                }}
            />

            {/* Header */}
            <div className="relative z-10 px-8 py-6 flex items-center justify-between border-b border-indigo-500/10 bg-slate-900/30 backdrop-blur-sm">
                <div>
                    <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 tracking-tight">
                        Constellation Map
                    </h2>
                    <p className="text-indigo-300/60 text-xs uppercase tracking-widest mt-1">
                        Your Knowledge Universe
                    </p>
                </div>
                <button
                    onClick={onClose}
                    className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-indigo-200 transition-colors backdrop-blur-md border border-white/10"
                >
                    <X className="w-6 h-6" />
                </button>
            </div>

            {/* Main Graph Area */}
            <div className="flex-1 relative">
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    nodeTypes={nodeTypes}
                    fitView
                    minZoom={0.5}
                    maxZoom={2}
                    className="bg-transparent"
                >
                    <Background color="#6366f1" gap={80} size={1} style={{ opacity: 0.15 }} />
                    <Controls
                        position="bottom-right"
                        showInteractive={false}
                        className="bg-slate-800/50 border-slate-700/50 text-indigo-100 fill-indigo-100 backdrop-blur-md overflow-hidden rounded-xl shadow-2xl"
                    />
                </ReactFlow>

                {/* Legend */}
                <div className="absolute bottom-8 left-8 p-4 rounded-xl bg-slate-900/80 backdrop-blur-md border border-indigo-500/20 shadow-2xl max-w-xs">
                    <h3 className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-3">Stellar Classifications</h3>
                    <div className="space-y-3">
                        <div className="flex items-center gap-3">
                            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                            <span className="text-xs text-slate-200 font-medium">Supernova (Mastered)</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.6)] animate-pulse" />
                            <span className="text-xs text-slate-200 font-medium">Protostar (Learning)</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Lock className="w-3 h-3 text-slate-500" />
                            <span className="text-xs text-slate-500 font-medium">Dark Matter (Locked)</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
