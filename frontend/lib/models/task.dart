class Task {
  final String id;
  final String title;
  int quadrant;
  int status;
  final DateTime? dueDate;
  final int syncVersion;

  Task({
    required this.id,
    required this.title,
    required this.quadrant,
    required this.status,
    this.dueDate,
    required this.syncVersion,
  });

  factory Task.fromJson(Map<String, dynamic> json) {
    return Task(
      id: json['_id'],
      title: json['title'],
      quadrant: json['quadrant'],
      status: json['status'],
      dueDate: json['due_date'] != null ? DateTime.fromMillisecondsSinceEpoch(json['due_date']) : null,
      syncVersion: json['sync_version'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      '_id': id,
      'title': title,
      'quadrant': quadrant,
      'status': status,
      'due_date': dueDate?.millisecondsSinceEpoch,
      'sync_version': syncVersion,
    };
  }
}
