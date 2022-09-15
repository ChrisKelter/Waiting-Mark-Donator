using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WMD.Data.Model;

public class Category
{
    [DatabaseGenerated(DatabaseGeneratedOption.Identity), Key]
    public Guid Id { get; set; }

    public Translatable Name { get; set; } = default!;
    public TimeSpan AverageWaitingTime { get; set; } = TimeSpan.FromMinutes(2);
}