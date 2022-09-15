using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WMD.Data.Model;

public class WaitingMark
{
    [DatabaseGenerated(DatabaseGeneratedOption.Identity), Key]
    public Guid Id { get; set; }

    public int Number { get; set; }
    public Category Category { get; set; } = default!;
    public DateTimeOffset EstimatedReadyTime { get; set; }
    public string CancelNumber { get; set; } = default!;
    public string Room { get; set; } = default!;
    public Status Status { get; set; }
}

public enum Status
{
    Waiting,
    Ready,
    Done,
    Cancelled
}