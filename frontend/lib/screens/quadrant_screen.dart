import 'package:flutter/material.dart';
import '../models/task.dart';

class QuadrantScreen extends StatefulWidget {
  @override
  _QuadrantScreenState createState() => _QuadrantScreenState();
}

class _QuadrantScreenState extends State<QuadrantScreen> {
  // Mock Data
  List<Task> tasks = [
    Task(id: '1', title: '修复崩溃 Bug', quadrant: 1, status: 0, syncVersion: 1),
    Task(id: '2', title: '重构数据库', quadrant: 2, status: 0, syncVersion: 1),
    Task(id: '3', title: '参加周会', quadrant: 3, status: 0, syncVersion: 1),
    Task(id: '4', title: '整理文档', quadrant: 4, status: 0, syncVersion: 1),
  ];

  void _onTaskDropped(Task task, int newQuadrant) {
    setState(() {
      task.quadrant = newQuadrant;
      // In a real app, call API or update local DB via Riverpod/Isar here.
      // e.g., TaskService.updateQuadrant(task.id, newQuadrant);
    });
  }

  Widget _buildQuadrant(int quadrantId, String title, Color color) {
    final quadrantTasks = tasks.where((t) => t.quadrant == quadrantId).toList();

    return Expanded(
      child: DragTarget<Task>(
        onAccept: (task) => _onTaskDropped(task, quadrantId),
        builder: (context, candidateData, rejectedData) {
          return Container(
            margin: EdgeInsets.all(4.0),
            padding: EdgeInsets.all(8.0),
            decoration: BoxDecoration(
              color: candidateData.isNotEmpty ? color.withOpacity(0.3) : color.withOpacity(0.1),
              border: Border.all(color: color, width: 2),
              borderRadius: BorderRadius.circular(12),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: TextStyle(fontWeight: FontWeight.bold, color: color)),
                Divider(color: color),
                Expanded(
                  child: ListView.builder(
                    itemCount: quadrantTasks.length,
                    itemBuilder: (context, index) {
                      final task = quadrantTasks[index];
                      return Draggable<Task>(
                        data: task,
                        feedback: Material(
                          child: Container(
                            padding: EdgeInsets.all(12),
                            color: Colors.white,
                            child: Text(task.title),
                          ),
                          elevation: 6.0,
                        ),
                        childWhenDragging: Opacity(
                          opacity: 0.3,
                          child: _buildTaskCard(task),
                        ),
                        child: _buildTaskCard(task),
                      );
                    },
                  ),
                ),
              ],
            ),
          );
        },
      ),
    );
  }

  Widget _buildTaskCard(Task task) {
    return Card(
      elevation: 2,
      margin: EdgeInsets.symmetric(vertical: 4),
      child: ListTile(
        leading: Checkbox(
          value: task.status == 2,
          onChanged: (val) {
            setState(() {
              task.status = val == true ? 2 : 0;
            });
          },
        ),
        title: Text(
          task.title,
          style: TextStyle(
            decoration: task.status == 2 ? TextDecoration.lineThrough : null,
          ),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('四象限任务看板'),
        actions: [
          IconButton(
            icon: Icon(Icons.push_pin),
            tooltip: '置顶浮窗 (Pin)',
            onPressed: () {
              // Call bitsdojo_window / system_alert_window API here
              ScaffoldMessenger.of(context).showSnackBar(
                SnackBar(content: Text('已触发置顶模式')),
              );
            },
          ),
        ],
      ),
      body: Column(
        children: [
          Expanded(
            child: Row(
              children: [
                _buildQuadrant(1, '重要且紧急 (Q1)', Colors.red),
                _buildQuadrant(2, '重要不紧急 (Q2)', Colors.orange),
              ],
            ),
          ),
          Expanded(
            child: Row(
              children: [
                _buildQuadrant(3, '不重要但紧急 (Q3)', Colors.blue),
                _buildQuadrant(4, '不重要不紧急 (Q4)', Colors.green),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
